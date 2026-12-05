from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.response import Response
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.db import transaction
from .models import Cliente, Producto, Venta, DetalleVenta
from .serializers import (UserSerializer, ClienteSerializer, ProductoSerializer, VentaSerializer)
from rest_framework.permissions import AllowAny

class LoginView(APIView):
    def post(self, request):
        username = request.data.get('username') or request.data.get('email')
        password = request.data.get('password')
        
        if username and '@' in username:
            try:
                user_obj = User.objects.get(email=username)
                username = user_obj.username
            except User.DoesNotExist:
                pass
                
        user = authenticate(username=username, password=password)
        if user:
            return Response({
                'id': user.id,
                'username': user.username,
                'nombre': f"{user.first_name} {user.last_name}".strip() or user.username,
                'email': user.email,
                'rol': 'Administrador' if (user.is_superuser or user.is_staff) else 'Vendedor'
            }, status=status.HTTP_200_OK)
            
        return Response(
            {'error': 'Credenciales inválidas. Revisa tu usuario/correo y contraseña.'}, 
            status=status.HTTP_401_UNAUTHORIZED
        )

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all().order_by('id')
    serializer_class = UserSerializer

class ClienteViewSet(viewsets.ModelViewSet):
    queryset = Cliente.objects.all().order_by('-id')
    serializer_class = ClienteSerializer

class ProductoViewSet(viewsets.ModelViewSet):
    queryset = Producto.objects.all().order_by('nombre')
    serializer_class = ProductoSerializer

class VentaViewSet(viewsets.ModelViewSet):
    queryset = Venta.objects.all().order_by('-fecha')
    serializer_class = VentaSerializer

    @transaction.atomic
    def create(self, request, *args, **kwargs):
        data = request.data
        items = data.get('items', [])
        descuento_pct = float(data.get('descuento_porcentaje', 0))

        if not items:
            return Response({'error': 'La venta debe incluir al menos un producto.'}, status=status.HTTP_400_BAD_REQUEST)

        subtotal_bruto = 0

        for item in items:
            try:
                prod = Producto.objects.get(id=item['producto_id'])
            except Producto.DoesNotExist:
                return Response({'error': f"El producto ID {item['producto_id']} no existe."}, status=status.HTTP_404_NOT_FOUND)

            if prod.stock < item['cantidad']:
                return Response({'error': f"Stock insuficiente para {prod.nombre}. Disponible: {prod.stock}"}, status=status.HTTP_400_BAD_REQUEST)

            subtotal_bruto += prod.precio_unitario * item['cantidad']

        descuento_monto = int(round(subtotal_bruto * (descuento_pct / 100)))
        monto_neto = max(0, subtotal_bruto - descuento_monto)
        iva = int(round(monto_neto * 0.19))
        total = monto_neto + iva

        venta = Venta.objects.create(
            tipo_documento=data.get('tipo_documento', 'BOLETA'),
            cliente_id=data.get('cliente_id'),
            vendedor=request.user if request.user.is_authenticated else None,
            monto_neto=monto_neto,
            iva=iva,
            total=total
        )

        for item in items:
            prod = Producto.objects.get(id=item['producto_id'])
            subtotal = prod.precio_unitario * item['cantidad']

            DetalleVenta.objects.create(
                venta=venta,
                producto=prod,
                cantidad=item['cantidad'],
                precio_unitario=prod.precio_unitario,
                subtotal=subtotal
            )

            prod.stock -= item['cantidad']
            prod.save()

        serializer = self.get_serializer(venta)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all().order_by('id')
    serializer_class = UserSerializer
    permission_classes = [AllowAny]