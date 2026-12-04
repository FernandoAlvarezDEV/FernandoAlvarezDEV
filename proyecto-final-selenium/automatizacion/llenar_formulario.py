"""
Proyecto Final - Programación Web
Llenado automático de formularios con Python y Selenium

El script abre el formulario (formulario/index.html) en Chrome
y llena todos los campos usando los ID de cada elemento.
"""

import os
import time

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import Select, WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

# tiempo de espera entre cada paso para que se vea en el video
PAUSA = 1

# rutas de los archivos
CARPETA = os.path.dirname(os.path.abspath(__file__))
RUTA_FORMULARIO = os.path.join(CARPETA, "..", "formulario", "index.html")
RUTA_IMAGEN = os.path.join(CARPETA, "foto_perfil.png")

# datos que se van a escribir en el formulario
datos = {
    "nombre": "Fernando",
    "apellido": "Alvarez",
    "correo": "fernando.alvarez@correo.com",
    "telefono": "8095551234",
    "fecha": "2003-08-15",
    "materias": ["Progra", "Base", "Mate"],
    "direccion": "Calle Principal #25, Colonia Centro",
    "estado": "Jalisco",
    "ciudad": "Guadalajara",
}


def abrir_navegador():
    opciones = webdriver.ChromeOptions()
    opciones.add_argument("--start-maximized")
    driver = webdriver.Chrome(options=opciones)
    driver.get("file:///" + os.path.abspath(RUTA_FORMULARIO).replace("\\", "/"))
    return driver


def llenar_formulario(driver):
    espera = WebDriverWait(driver, 10)

    # 1. Nombre (TextBox)
    print("Llenando nombre...")
    driver.find_element(By.ID, "nombre").send_keys(datos["nombre"])
    time.sleep(PAUSA)

    # 2. Apellido (TextBox)
    print("Llenando apellido...")
    driver.find_element(By.ID, "apellido").send_keys(datos["apellido"])
    time.sleep(PAUSA)

    # 3. Correo (Email)
    print("Llenando correo...")
    driver.find_element(By.ID, "correo").send_keys(datos["correo"])
    time.sleep(PAUSA)

    # 4. Genero (RadioButton)
    print("Seleccionando genero...")
    driver.find_element(By.ID, "generoMasculino").click()
    time.sleep(PAUSA)

    # 5. Telefono (Number)
    print("Llenando telefono...")
    driver.find_element(By.ID, "telefono").send_keys(datos["telefono"])
    time.sleep(PAUSA)

    # 6. Fecha de nacimiento (DatePicker)
    # el input date cambia de formato segun el idioma de la compu,
    # por eso le pongo el valor con javascript
    print("Seleccionando fecha de nacimiento...")
    fecha = driver.find_element(By.ID, "fechaNacimiento")
    driver.execute_script(
        "arguments[0].value = arguments[1];"
        "arguments[0].dispatchEvent(new Event('change'));",
        fecha, datos["fecha"])
    time.sleep(PAUSA)

    # 7. Materias (AutoComplete)
    # escribo una parte de la materia y le doy click a la sugerencia
    print("Agregando materias...")
    campo_materias = driver.find_element(By.ID, "materias")
    for materia in datos["materias"]:
        campo_materias.send_keys(materia)
        sugerencia = espera.until(
            EC.element_to_be_clickable((By.CSS_SELECTOR, "#sugerencias li")))
        time.sleep(0.5)
        sugerencia.click()
        time.sleep(0.5)
    time.sleep(PAUSA)

    # 8. Hobby (CheckBox)
    print("Marcando hobbies...")
    driver.find_element(By.ID, "hobbyDeportes").click()
    driver.find_element(By.ID, "hobbyMusica").click()
    driver.find_element(By.ID, "hobbyVideojuegos").click()
    time.sleep(PAUSA)

    # 9. Cargar imagen (Upload File)
    print("Subiendo imagen...")
    driver.find_element(By.ID, "imagen").send_keys(RUTA_IMAGEN)
    time.sleep(PAUSA)

    # 10. Direccion (TextArea)
    print("Llenando direccion...")
    driver.find_element(By.ID, "direccion").send_keys(datos["direccion"])
    time.sleep(PAUSA)

    # 11. Estado (DropDown)
    print("Seleccionando estado...")
    Select(driver.find_element(By.ID, "estado")).select_by_visible_text(datos["estado"])
    time.sleep(PAUSA)

    # 12. Ciudad (DropDown) - se habilita despues de elegir el estado
    print("Seleccionando ciudad...")
    espera.until(EC.element_to_be_clickable((By.ID, "ciudad")))
    Select(driver.find_element(By.ID, "ciudad")).select_by_visible_text(datos["ciudad"])
    time.sleep(PAUSA)

    # 13. Boton Enviar (Button)
    print("Enviando formulario...")
    boton = driver.find_element(By.ID, "btnEnviar")
    driver.execute_script("arguments[0].scrollIntoView();", boton)
    time.sleep(0.5)
    boton.click()

    # reviso que salga la ventana de confirmacion
    espera.until(EC.visibility_of_element_located((By.ID, "modal")))
    print("\nFormulario enviado correctamente!")


if __name__ == "__main__":
    driver = abrir_navegador()
    try:
        time.sleep(PAUSA)
        llenar_formulario(driver)
        time.sleep(5)  # para ver el resultado antes de cerrar
    except Exception as error:
        print("Ocurrio un error:", error)
    finally:
        driver.quit()
