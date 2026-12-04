# Proyecto Final - Llenado automático de formularios

Materia: Programación Web

Aplicación en Python que llena automáticamente un formulario web usando Selenium WebDriver.
El formulario lo hice con HTML, CSS y JavaScript y cada control tiene su propio `id`, que es lo que usa Selenium para encontrarlos.

## Estructura

```
proyecto-final-selenium/
├── formulario/
│   ├── index.html      -> el formulario
│   ├── estilos.css     -> diseño
│   └── script.js       -> autocompletado, ciudades, validaciones y ventana de resultado
└── automatizacion/
    ├── llenar_formulario.py   -> script de Selenium
    └── foto_perfil.png        -> imagen que se sube en el formulario
```

## Controles del formulario

| No. | Elemento | Tipo | ID |
|----|----|----|----|
| 1 | Nombre | TextBox | `nombre` |
| 2 | Apellido | TextBox | `apellido` |
| 3 | Correo | Email | `correo` |
| 4 | Género | RadioButton | `generoMasculino`, `generoFemenino`, `generoOtro` |
| 5 | Teléfono | Number | `telefono` |
| 6 | Fecha de nacimiento | DatePicker | `fechaNacimiento` |
| 7 | Materias | AutoComplete | `materias` |
| 8 | Hobby | CheckBox | `hobbyDeportes`, `hobbyLectura`, `hobbyMusica`, `hobbyVideojuegos` |
| 9 | Cargar imagen | Upload File | `imagen` |
| 10 | Dirección | TextArea | `direccion` |
| 11 | Estado | DropDown | `estado` |
| 12 | Ciudad | DropDown | `ciudad` |
| 13 | Botón Enviar | Button | `btnEnviar` |

## Cómo ejecutarlo

1. Tener instalado Python 3 y Google Chrome.
2. Instalar Selenium:

```bash
pip install selenium
```

3. Correr el script desde la carpeta del proyecto:

```bash
python automatizacion/llenar_formulario.py
```

Se abre Chrome, se llena el formulario paso por paso y al final se presiona **Enviar**, que muestra una ventana con todos los datos capturados.

> Con Selenium 4.6 o más nuevo no hace falta descargar el chromedriver, Selenium lo descarga solo.
