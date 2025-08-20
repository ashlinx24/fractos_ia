# backend/main.py - CON LA URL CORRECTA DEL WORKFLOW
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import cloudinary.uploader
import requests
import os
import uuid
from datetime import datetime

# Cargar variables
load_dotenv()

# Configurar Cloudinary
import cloudinary
cloudinary.config(
    cloud_name=os.getenv('CLOUDINARY_CLOUD_NAME'),
    api_key=os.getenv('CLOUDINARY_API_KEY'),
    api_secret=os.getenv('CLOUDINARY_API_SECRET'),
    secure=True
)

# Crear app
app = FastAPI(title="FRACTOS.IA - URL Correcta")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # ← Permitir todo temporalmente
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def llamar_workflow_correcto(imagen_url: str):
    """Llamar workflow con la URL correcta"""
    try:
        print(f"📡 Llamando workflow con URL correcta...")
        print(f"🖼️ Imagen: {imagen_url}")
        
        # URL correcta que encontraste
        api_url = "https://serverless.roboflow.com/infer/workflows/tfg-vn7zs/custom-workflow-3"
        
        # Headers
        headers = {
            "Content-Type": "application/json"
        }
        
        # Payload con la estructura correcta
        payload = {
            "api_key": os.getenv('ROBOFLOW_API_KEY'),
            "inputs": {
                "image2": {
                    "type": "url",
                    "value": imagen_url
                }
            }
        }
        
        print(f"🎯 URL: {api_url}")
        print(f"📦 Payload: {payload}")
        
        # Hacer la llamada POST
        response = requests.post(api_url, json=payload, headers=headers, timeout=45)
        
        print(f"📡 Status Code: {response.status_code}")
        print(f"📄 Response: {response.text}")
        
        if response.status_code == 200:
            resultado = response.json()
            print(f"✅ Workflow ejecutado exitosamente")
            return resultado
        else:
            raise Exception(f"HTTP {response.status_code}: {response.text}")
            
    except Exception as e:
        print(f"❌ Error en workflow: {str(e)}")
        raise

@app.get("/")
async def root():
    return {
        "mensaje": "FRACTOS.IA - Workflow funcionando con URL correcta",
        "status": "OK",
        "workflow_url": "https://serverless.roboflow.com/infer/workflows/tfg-vn7zs/custom-workflow-3"
    }

@app.get("/api/test")
async def test_configuracion():
    return {
        "servidor": "funcionando",
        "workflow_url": "https://serverless.roboflow.com/infer/workflows/tfg-vn7zs/custom-workflow-3",
        "roboflow": {
            "workspace": os.getenv('ROBOFLOW_WORKSPACE'),
            "proyecto": os.getenv('ROBOFLOW_PROJECT'),
            "api_key_presente": bool(os.getenv('ROBOFLOW_API_KEY'))
        }
    }

@app.get("/api/test-roboflow")
async def test_workflow_url_correcta():
    """Test con la URL correcta del workflow"""
    try:
        print("🧪 Probando workflow con URL correcta...")
        
        # Imagen de prueba
        imagen_test = "https://res.cloudinary.com/demo/image/upload/sample.jpg"
        
        resultado = llamar_workflow_correcto(imagen_test)
        
        return {
            "status": "✅ WORKFLOW FUNCIONANDO",
            "mensaje": "Workflow ejecutado correctamente con la URL encontrada",
            "url_usada": "https://serverless.roboflow.com/infer/workflows/tfg-vn7zs/custom-workflow-3",
            "resultado_completo": resultado,
            "imagen_test": imagen_test
        }
        
    except Exception as e:
        return {
            "status": "❌ ERROR",
            "error": str(e),
            "mensaje": "Error ejecutando workflow"
        }

@app.post("/api/detectar-hueso")
async def detectar_hueso_final(
    file: UploadFile = File(...),
    paciente_id: str = Form("test")
):
    """Detectar hueso usando la URL correcta del workflow"""
    try:
        print(f"🦴 Detectando hueso para: {paciente_id}")
        
        # 1. Subir a Cloudinary
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        public_id = f"deteccion-final/{paciente_id}_{timestamp}"
        
        cloudinary_result = cloudinary.uploader.upload(
            file.file,
            public_id=public_id,
            upload_preset=os.getenv('CLOUDINARY_UPLOAD_PRESET'),
            quality="auto:best"
        )
        
        imagen_url = cloudinary_result["secure_url"]
        print(f"✅ Imagen subida: {imagen_url}")
        
        # 2. Analizar con workflow
        print("🤖 Analizando con workflow...")
        resultado = llamar_workflow_correcto(imagen_url)
        
        print(f"📊 Resultado del workflow: {resultado}")
        
        # 3. Procesar resultado basado en tu estructura de datos anterior
        tipo_hueso = "no_detectado"
        confianza = 0
        detecciones = []
        total_predictions = 0
        
        # Buscar predictions en toda la estructura
        def buscar_predictions(obj, path=""):
            predictions = []
            if isinstance(obj, dict):
                for key, value in obj.items():
                    current_path = f"{path}.{key}" if path else key
                    if key == "predictions" and isinstance(value, dict) and "predictions" in value:
                        if isinstance(value["predictions"], list):
                            predictions.extend(value["predictions"])
                            print(f"🎯 Encontré predictions en: {current_path}")
                    elif key == "predictions" and isinstance(value, list):
                        predictions.extend(value)
                        print(f"🎯 Encontré predictions en: {current_path}")
                    else:
                        predictions.extend(buscar_predictions(value, current_path))
            elif isinstance(obj, list):
                for i, item in enumerate(obj):
                    predictions.extend(buscar_predictions(item, f"{path}[{i}]"))
            return predictions
        
        todas_predictions = buscar_predictions(resultado)
        total_predictions = len(todas_predictions)
        
        print(f"🔍 Total predictions encontradas: {total_predictions}")
        
        if todas_predictions:
            # Tomar la predicción con mayor confianza
            mejor_pred = max(todas_predictions, key=lambda x: x.get("confidence", 0))
            
            tipo_hueso = mejor_pred.get("class", "no_detectado")
            confianza = round(mejor_pred.get("confidence", 0) * 100, 1)
            
            detecciones.append({
                "tipo": tipo_hueso,
                "confianza": confianza,
                "bbox": [
                    mejor_pred.get("x", 0),
                    mejor_pred.get("y", 0),
                    mejor_pred.get("width", 0),
                    mejor_pred.get("height", 0)
                ],
                "prediction_completa": mejor_pred
            })
            
            print(f"✅ Mejor detección: {tipo_hueso} ({confianza}%)")
        else:
            print("❌ No se encontraron predictions en la respuesta")
        
        # 4. Mapear nombres técnicos a nombres amigables
        tipos_hueso_nombres = {
            "hueso_femur": "Fémur",
            "hueso_tibia_y_perone": "Tibia y Peroné",
            "hueso_humero": "Húmero", 
            "hueso_radio_y_cubito": "Radio y Cúbito"
        }
        
        nombre_amigable = tipos_hueso_nombres.get(tipo_hueso, tipo_hueso)
        
        return {
            "success": True,
            "tipo_hueso": tipo_hueso,
            "nombre_hueso": nombre_amigable,
            "confianza": confianza,
            "detecciones": detecciones,
            "total_predictions": total_predictions,
            "imagen_url": imagen_url,
            "imagen_info": {
                "width": cloudinary_result['width'],
                "height": cloudinary_result['height'],
                "format": cloudinary_result['format'],
                "bytes": cloudinary_result['bytes']
            },
            "resultado_workflow": resultado,
            "workflow_url": "https://serverless.roboflow.com/infer/workflows/tfg-vn7zs/custom-workflow-3",
            "mensaje": f"Detección: {nombre_amigable} ({confianza}%)" if tipo_hueso != "no_detectado" else "No se detectó hueso. Asegúrate de subir una radiografía clara de extremidad."
        }
        
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        raise HTTPException(500, str(e))

@app.post("/api/debug-workflow")
async def debug_workflow(file: UploadFile = File(...)):
    """Debug: ver respuesta cruda del workflow"""
    try:
        # Subir imagen
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        public_id = f"debug-workflow/{timestamp}"
        
        cloudinary_result = cloudinary.uploader.upload(
            file.file,
            public_id=public_id,
            upload_preset=os.getenv('CLOUDINARY_UPLOAD_PRESET')
        )
        
        imagen_url = cloudinary_result["secure_url"]
        
        # Llamar workflow y devolver resultado crudo
        resultado = llamar_workflow_correcto(imagen_url)
        
        return {
            "imagen_url": imagen_url,
            "resultado_crudo": resultado,
            "workflow_url": "https://serverless.roboflow.com/infer/workflows/tfg-vn7zs/custom-workflow-3",
            "mensaje": "Debug: resultado sin procesar del workflow"
        }
        
    except Exception as e:
        raise HTTPException(500, str(e))

if __name__ == "__main__":
    import uvicorn
    print("🚀 Iniciando FRACTOS.IA - Workflow con URL correcta")
    print("🔗 URL del workflow: https://serverless.roboflow.com/infer/workflows/tfg-vn7zs/custom-workflow-3")
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)