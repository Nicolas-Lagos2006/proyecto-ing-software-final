from django.db import models
from django.contrib.auth.models import User

class Cliente(models.Model):
    rut = models.CharField(max_length=12, unique=True)
    nombre = models.CharField(max_length=150)
    direccion = models.CharField(max_length=255, blank=True, null=True)
    giro = models.CharField(max_length=150, blank=True, null=True)
    email = models.EmailField(blank=True, null=True)

    def __str__(self):
        return f"{self.nombre} ({self.rut})"

class Producto(models.Model):
    codigo = models.CharField(max_length=50, unique=True)
    nombre = models.CharField(max_length=150)
    precio_unitario = models.IntegerField()
    stock = models.IntegerField(default=0)
    imagen_url = models.URLField(blank=True, null=True)

    def __str__(self):
        return f"{self.nombre} - ${self.precio_unitario}"

class Venta(models.Model):
    TIPO_DOCUMENTO_CHOICES = [
        ('BOLETA', 'Boleta Electrónica'),
        ('FACTURA', 'Factura Electrónica'),
    ]

    numero_documento = models.AutoField(primary_key=True)
    tipo_documento = models.CharField(max_length=10, choices=TIPO_DOCUMENTO_CHOICES, default='BOLETA')
    cliente = models.ForeignKey(Cliente, on_delete=models.SET_NULL, null=True, blank=True)
    vendedor = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    fecha = models.DateTimeField(auto_now_add=True)
    monto_neto = models.IntegerField()
    iva = models.IntegerField()
    total = models.IntegerField()

    def __str__(self):
        return f"{self.tipo_documento} #{self.numero_documento} - ${self.total}"

class DetalleVenta(models.Model):
    venta = models.ForeignKey(Venta, related_name='detalles', on_delete=models.CASCADE)
    producto = models.ForeignKey(Producto, on_delete=models.PROTECT)
    cantidad = models.IntegerField()
    precio_unitario = models.IntegerField()
    subtotal = models.IntegerField()

    def __str__(self):
        return f"{self.cantidad} x {self.producto.nombre}"