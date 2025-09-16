from rest_framework import serializers
from .models import Equipment

class EquipmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Equipment
        fields = '__all__' 

    def validate_numero_serie(self, value):
        if len(value) < 5:
            raise serializers.ValidationError("Número de série deve ter pelo menos 5 caracteres.")
        return value

    def create(self, validated_data):
        return Equipment.objects.create(**validated_data)

    def update(self, instance, validated_data):
        instance.tipo = validated_data.get('tipo', instance.tipo)
        instance.fabricante = validated_data.get('fabricante', instance.fabricante)
        instance.modelo = validated_data.get('modelo', instance.modelo)
        instance.numero_serie = validated_data.get('numero_serie', instance.numero_serie)
        instance.data_compra = validated_data.get('data_compra', instance.data_compra)
        instance.valor_compra = validated_data.get('valor_compra', instance.valor_compra)
        instance.save()
        return instance