from django import forms
from .models import Equipment

class EquipmentForm(forms.ModelForm):
    class Meta:
        model = Equipment
        fields = ['tipo','fabricante','modelo','numero_serie','data_compra','valor_compra']
        widgets = {
            'tipo': forms.TextInput(attrs={'class': 'form-control'}),
            'fabricante': forms.TextInput(attrs={'class': 'form-control'}),
            'modelo': forms.TextInput(attrs={'class': 'form-control'}),
            'numero_serie': forms.TextInput(attrs={'class': 'form-control'}),
            'data_compra': forms.DateInput(attrs={'type': 'date', 'class': 'form-control'}),
            'valor_compra': forms.NumberInput(attrs={'class': 'form-control', 'step': '0.01'}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        for name, field in self.fields.items():
            cls = field.widget.__class__.__name__
            if cls in ('Select', 'SelectMultiple'):
                field.widget.attrs['class'] = (field.widget.attrs.get('class','') + ' form-select').strip()
            else:
                if 'form-control' not in field.widget.attrs.get('class',''):
                    field.widget.attrs['class'] = (field.widget.attrs.get('class','') + ' form-control').strip()
            if self.errors.get(name):
                field.widget.attrs['class'] += ' is-invalid'