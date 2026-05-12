import streamlit as st
import numpy as np
import joblib

# Load model + scaler
model = joblib.load("models/best_model.pkl")
scaler = joblib.load("models/scaler.pkl")

st.title("Parkinson’s Disease Progression Prediction")

st.write("Enter patient voice measurement values:")

# Input fields
age = st.number_input("Age", 30, 100, 65)
sex = st.selectbox("Sex (0 = Female, 1 = Male)", [0, 1])
motor_UPDRS = st.number_input("Motor UPDRS", 0.0, 60.0, 25.0)

jitter_percent = st.number_input("Jitter (%)", 0.0, 1.0, 0.005)
jitter_abs = st.number_input("Jitter (Abs)", 0.0, 0.001, 0.00003)
jitter_rap = st.number_input("Jitter RAP", 0.0, 1.0, 0.003)
jitter_ppq5 = st.number_input("Jitter PPQ5", 0.0, 1.0, 0.003)
jitter_ddp = st.number_input("Jitter DDP", 0.0, 1.0, 0.009)

shimmer = st.number_input("Shimmer", 0.0, 1.0, 0.03)
shimmer_db = st.number_input("Shimmer (dB)", 0.0, 5.0, 0.3)
shimmer_apq3 = st.number_input("Shimmer APQ3", 0.0, 1.0, 0.02)
shimmer_apq5 = st.number_input("Shimmer APQ5", 0.0, 1.0, 0.02)
shimmer_apq11 = st.number_input("Shimmer APQ11", 0.0, 1.0, 0.03)
shimmer_dda = st.number_input("Shimmer DDA", 0.0, 1.0, 0.06)

nhr = st.number_input("NHR", 0.0, 1.0, 0.02)
hnr = st.number_input("HNR", 0.0, 40.0, 21.0)

rpde = st.number_input("RPDE", 0.0, 1.0, 0.4)
dfa = st.number_input("DFA", 0.0, 1.0, 0.7)
ppe = st.number_input("PPE", 0.0, 1.0, 0.2)

if st.button("Predict Total UPDRS"):
    input_data = np.array([[
        age, sex, motor_UPDRS,
        jitter_percent, jitter_abs, jitter_rap, jitter_ppq5, jitter_ddp,
        shimmer, shimmer_db, shimmer_apq3, shimmer_apq5,
        shimmer_apq11, shimmer_dda,
        nhr, hnr, rpde, dfa, ppe
    ]])

    input_scaled = scaler.transform(input_data)
    prediction = model.predict(input_scaled)

    st.success(f"Predicted Total UPDRS Score: {prediction[0]:.2f}")