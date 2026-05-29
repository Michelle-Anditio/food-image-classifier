import { useState, useRef, useEffect } from "react";
import * as tf from "@tensorflow/tfjs";
import "./App.css";


const CLASSES = ["Baked Potato", "Crispy Chicken", "Donut", "Pizza", "Sandwich"];

const EMOJIS = {
  "Baked Potato": "🥔",
  "Crispy Chicken": "🍗",
  Donut: "🍩",
  Pizza: "🍕",
  Sandwich: "🥪",
};

export default function App() {
  const [model, setModel] = useState(null);
  const [loadingModel, setLoadingModel] = useState(true);
  const [modelError, setModelError] = useState("");
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [predicting, setPredicting] = useState(false);

  const imgRef = useRef(null);
  const fileRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    async function loadModel() {
      try {
        const loadedModel = await tf.loadGraphModel("/tfjs_model/model.json");

        if (isMounted) {
          setModel(loadedModel);
          setLoadingModel(false);
        }
      } catch (error) {
        console.error("Failed to load model:", error);

        if (isMounted) {
          setModelError("Model gagal dimuat. Coba refresh halaman.");
          setLoadingModel(false);
        }
      }
    }

    loadModel();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (image) URL.revokeObjectURL(image);
    };
  }, [image]);

  const handleFile = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (image) URL.revokeObjectURL(image);

    setResult(null);
    setImage(URL.createObjectURL(file));
  };

  const predict = async () => {
    if (!model || !imgRef.current || predicting) return;

    setPredicting(true);

    let inputTensor;
    let outputTensor;

    try {
      inputTensor = tf.browser
        .fromPixels(imgRef.current)
        .resizeBilinear([224, 224])
        .toFloat()
        .expandDims(0);
    
      const output = await model.executeAsync(inputTensor);
      outputTensor = Array.isArray(output) ? output[0] : output;

      const preds = await outputTensor.data();

      const sortedResults = CLASSES.map((label, index) => ({
        label,
        prob: preds[index] ?? 0,
      })).sort((a, b) => b.prob - a.prob);

      setResult(sortedResults);
    } catch (error) {
      console.error("Prediction failed:", error);
      alert("Prediksi gagal. Coba upload gambar lain.");
    } finally {
      inputTensor?.dispose();
      outputTensor?.dispose();
      setPredicting(false);
    }
  };

  return (
    <main className="app">
      <section className="hero">
        <p className="eyebrow">Deep Learning Web Demo</p>

        <h1>🍔 Food Image Classifier</h1>

        <p className="subtitle">
          Upload a food image and let the AI predict its category.
        </p>

        <div className="supported-foods">
          {CLASSES.map((food) => (
            <span key={food}>
              {EMOJIS[food]} {food}
            </span>
          ))}
        </div>
      </section>

      <section className="status-card">
        {loadingModel && <span className="status loading">⏳ Loading model...</span>}
        {!loadingModel && !modelError && (
          <span className="status ready">✅ AI model ready</span>
        )}
        {modelError && <span className="status error">⚠️ {modelError}</span>}
      </section>

      <section
        className={`upload-card ${image ? "has-image" : ""}`}
        onClick={() => {
          if (!predicting) fileRef.current?.click();
        }}
      >
        {predicting && (
          <div className="analyzing-overlay">
            <span className="large-spinner" />
            Analyzing image...
          </div>
        )}
        {image ? (
          <img
            ref={imgRef}
            src={image}
            alt="Uploaded food preview"
            crossOrigin="anonymous"
            className="preview-image"
          />
        ) : (
          <div className="upload-placeholder">
            <span>📸</span>
            <strong>Upload food image</strong>
            <p>Click here to choose an image</p>
          </div>
        )}
      </section>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={handleFile}
        hidden
      />

      {image && (
        <button
          className="predict-button"
          onClick={predict}
          disabled={predicting || loadingModel || Boolean(modelError)}
        >
          {predicting ? (
            <>
              <span className="button-spinner" />
              Analyzing image...
            </>
          ) : (
            "Predict Food"
          )}
        </button>
      )}

      {result && (
          <section className="result-section">
          <div className="result-card">
            <p className="result-emoji">{EMOJIS[result[0].label]}</p>
        
            <p className="result-label">
              {result[0].label}
            </p>
        
            <p className="result-confidence">
              {(result[0].prob * 100).toFixed(1)}% confidence
            </p>
        
            {result[0].prob < 0.7 && (
              <p className="low-confidence">
                ⚠️ Low confidence prediction
              </p>
            )}
          </div>

          <div className="rank-card">
            <h2>Prediction Details</h2>

            {result.map((item) => (
              <div key={item.label} className="rank-item">
                <div className="rank-label">
                  <span>
                    {EMOJIS[item.label]} {item.label}
                  </span>
                  <span>{(item.prob * 100).toFixed(1)}%</span>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-bar"
                    style={{ width: `${item.prob * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    <footer className="footer">
      Built with React • TensorFlow.js • Vite
    </footer>
    </main>
  );
}