import React, { useRef, useState, useCallback } from "react";
import Webcam from "react-webcam";
import Comentario from "./comentario";

const CamaraConFoto = () => {
    const webcamRef = useRef(null);
    const [imgSrc, setImgSrc] = useState(null);

    // Función para capturar el frame actual
    const capturar = useCallback(() => {
        const imageSrc = webcamRef.current.getScreenshot();
        setImgSrc(imageSrc);
    }, [webcamRef]);

    return (
        <div style={{ scrollBehavior: 'smooth', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <h3>Capturar Foto con React Webcam</h3>

            {/* Configuración de la Cámara */}
            <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                videoConstraints={{ width: 1280, height: 720, facingMode: "user" }}
                style={{ borderRadius: '15px', width: '1000px' }}
            />

            <button onClick={capturar} style={{ padding: '10px 20px', cursor: 'pointer' }}>
                📸 Tomar Foto
            </button>

            {/* Vista previa de la captura */}
            {imgSrc && (
                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '20px' }}>
                    <div>
                        <h4>Vista previa:</h4>
                        <img src={imgSrc} alt="Captura" style={{ width: '200px', border: '2px solid green' }} />
                    </div>
                    <Comentario />
                </div>
            )}
        </div>
    );
};

export default CamaraConFoto;