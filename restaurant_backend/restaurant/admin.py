from django.contrib import admin
from .models import Table, Order

@admin.register(Table)
class TableAdmin(admin.ModelAdmin):
    list_display = ["id", "name", "capacity", "is_available", "created_at"]
    list_filter = ["is_available"]
    search_fields = ["name"]

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ["id", "table", "items_summary", "total", "status", "created_at"]
    list_filter = ["status"]
    search_fields = ["items_summary", "table__name"]
    readonly_fields = ["created_at"]
