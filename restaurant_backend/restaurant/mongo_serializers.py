from rest_framework import serializers

class MenuSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=120)
    category = serializers.CharField(max_length=120)
    price = serializers.FloatField()
    is_available = serializers.BooleanField(default=True)

class OrderEventSerializer(serializers.Serializer):
    order_id = serializers.IntegerField()
    event_type = serializers.CharField(max_length=50)  
    source = serializers.CharField(max_length=50) 
    note = serializers.CharField(required=False, allow_blank=True)
