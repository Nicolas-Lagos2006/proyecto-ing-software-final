from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Cliente, Producto, Venta, DetalleVenta

class UserSerializer(serializers.ModelSerializer):
    rol = serializers.SerializerMethodField()
    password = serializers.CharField(write_only=True, required=False)

    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name', 'email', 'rol', 'is_active', 'password']

    def get_rol(self, obj):
        return 'Administrador' if (obj.is_superuser or obj.is_staff) else 'Vendedor'

    def create(self, validated_data):
        password = validated_data.pop('password', 'proyecto123')
        rol_input = self.initial_data.get('rol', 'Vendedor')
        es_admin = rol_input == 'Administrador'
        
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            password=password,
            is_staff=es_admin,
            is_superuser=es_admin
        )
        return user

class ClienteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cliente
        fields = '__all__'

class ProductoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Producto
        fields = '__all__'

class DetalleVentaSerializer(serializers.ModelSerializer):
    producto_nombre = serializers.ReadOnlyField(source='producto.nombre')
    producto_codigo = serializers.SerializerMethodField()

    class Meta:
        model = DetalleVenta
        fields = ['id', 'producto', 'producto_codigo', 'producto_nombre', 'cantidad', 'precio_unitario', 'subtotal']

    def get_producto_codigo(self, obj):
        return getattr(obj.producto, 'codigo', None) or f"PROD-{obj.producto.id:03d}"

class VentaSerializer(serializers.ModelSerializer):
    detalles = DetalleVentaSerializer(many=True, read_only=True)
    cliente_nombre = serializers.SerializerMethodField()
    cliente_rut = serializers.SerializerMethodField()

    class Meta:
        model = Venta
        fields = [
            'numero_documento', 'tipo_documento', 'cliente', 'cliente_nombre', 
            'cliente_rut', 'vendedor', 'fecha', 'monto_neto', 'iva', 'total', 'detalles'
        ]

    def get_cliente_nombre(self, obj):
        return obj.cliente.nombre if obj.cliente else 'Cliente Ocasional'

    def get_cliente_rut(self, obj):
        return getattr(obj.cliente, 'rut', 'Sin RUT') if obj.cliente else 'Sin RUT'