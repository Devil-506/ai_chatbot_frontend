# Biomedical engineering projects

Je m’intéresse au génie biomédical, en particulier aux capteurs portables, au traitement du signal et aux jumeaux numériques. Avec **SafeWatch**, j’explore comment présenter les mouvements mesurés par un capteur à un aidant. Avec **E-Nose**, j’étudie comment tester un système de mesure en simulation avant de passer au matériel.

## Expériences interactives

Ces quatre expériences fonctionnent dans le navigateur, sans compte ni installation.

| Expérience | Manipulation | Données |
| --- | --- | --- |
| [Radiographie thoracique](https://ai-chatbot-frontend-bay.vercel.app/labs/seuil.html) | Changer le seuil et compter les faux positifs et les faux négatifs | 624 radiographies de test, résultats agrégés |
| [Fenêtrage du scanner](https://ai-chatbot-frontend-bay.vercel.app/labs/scanner.html) | Comparer les niveaux de gris et les unités Hounsfield | Coupe synthétique à six inserts |
| [SafeWatch](https://ai-chatbot-frontend-bay.vercel.app/labs/mouvement.html) | Simuler une coupure de transmission et mesurer la perte du pic | Accélération synthétique à 50 Hz |
| [E-Nose](https://ai-chatbot-frontend-bay.vercel.app/labs/capteurs.html) | Examiner les confusions entre six classes | 48 essais simulés |

## Selected work

### [SafeWatch](https://github.com/Devil-506/safewatch) · Wearable motion sensing

How can a caregiver review the movement recorded by a wearable device? SafeWatch connects a [mobile sensor interface](https://github.com/Devil-506/safewatch/blob/main/frontend/src/pages/MobileSensor.tsx) to an [Express API](https://github.com/Devil-506/safewatch/blob/main/backend/src/routes/sensor.js) and a [React dashboard](https://github.com/Devil-506/safewatch/blob/main/frontend/src/pages/Dashboard.tsx).

One engineering challenge is keeping the sensor features in the order expected by the model. The prototype currently generates 47 of 48 expected features. A [separate test suite](https://github.com/Devil-506/safewatch/blob/fix/inference-contract/ml-service/test_contract.py) checks that the proposed safeguard blocks incompatible inputs. Predictions remain unverified. This project is for engineering demonstrations only.

### [Traitement DICOM en Python](https://github.com/Devil-506/DICOM) · Imagerie médicale

La [visionneuse locale](https://github.com/Devil-506/DICOM/blob/main/viewer.py) sépare le fenêtrage des coupes de scanner et l’étude de radiographies pédiatriques. Sur PneumoniaMNIST, le modèle classe correctement 380 des 390 images étiquetées « pneumonie », mais signale aussi 79 des 234 images normales. [Méthode et limites](https://github.com/Devil-506/DICOM/blob/main/research/README.md).

Comment le fenêtrage modifie-t-il la perception du contraste ? La [comparaison de trois fenêtres](https://github.com/Devil-506/DICOM/blob/main/fenetrage.png) illustre ce choix sur une même coupe synthétique. Les scripts conservent les valeurs en unités Hounsfield pour mesurer les régions d’intérêt.

### [E-Nose Digital Twin](https://github.com/Devil-506/Enose-Digital-Twin-Pro)

A virtual electronic nose links a sensor chamber, ESP32 firmware, a browser console and a classification service. The [simulation benchmark](https://github.com/Devil-506/Enose-Digital-Twin-Pro/blob/main/docs/simulation-benchmark.json) separates subjects used for training from those used for evaluation. The classifier only accepts simulated runs.

### [CardioSignal AI](https://github.com/Devil-506/CardioSignal-AI)

How much does a shorter recording change rhythm classification? The [paired experiment](https://github.com/Devil-506/CardioSignal-AI/blob/main/docs/validation.json) compares 8-second and 20-second synthetic ECG windows. A separate [MIT-BIH benchmark](https://github.com/Devil-506/CardioSignal-AI/blob/main/public_benchmark.py) evaluates beat detection on recorded signals.

### [EdgeAI Benchmark Lab](https://github.com/Devil-506/EdgeAI-Benchmark-Lab)

A smaller model can run more slowly. The [CPU measurements](https://github.com/Devil-506/EdgeAI-Benchmark-Lab/blob/main/docs/validation.json) compare FP32 and INT8 inference across three batch sizes, including latency, storage and numerical differences.

## Interactive demo

[Open ConnectCare](https://ai-chatbot-frontend-bay.vercel.app/?demo) to try a French-language chat interface. Select the robot in the upper-right corner, then **Vocabulaire** for a scripted ECG example. Messages in demo mode stay in the browser. Use fictional examples only.

## Applications et outils

- [Contrôle qualité en radiologie](https://github.com/Devil-506/tp-imagerie) · Simuler un contrôle périodique, examiner les résultats et imprimer un rapport. Le [client de mesure](https://github.com/Devil-506/tp-frontend) et son [API locale](https://github.com/Devil-506/tp-backend) illustrent l’enregistrement concurrent de relevés fictifs.
- [Recherche documentaire](https://github.com/Devil-506/medical-ai-assistant) · Comparer deux méthodes de recherche sur des procédures de maintenance fictives en français, y compris des requêtes avec fautes de frappe.
- [Serveur ConnectCare](https://github.com/Devil-506/connect_care_bot) · Tester un dialogue Socket.IO en local avec des réponses prédéfinies.

## More experiments

| Area | Project | Question |
| --- | --- | --- |
| Control | [BioRobotics](https://github.com/Devil-506/BioRobotics-Simulator) | How do two feedback controllers respond to a change in target angle? |
| Imaging | [MedVision](https://github.com/Devil-506/MedVision-AI) | Which parts of a generated image affect the classifier’s output? |
| Equipment | [MedPredict](https://github.com/Devil-506/MedPredict-Maintenance) | How well does a model estimate remaining life on previously unseen machines? |
| Telemetry | [Hospital IoT](https://github.com/Devil-506/Hospital-IoT-Digital-Twin) | Which injected faults trigger alerts? |
| Security | [MedSec](https://github.com/Devil-506/MedSec-Lab) | What happens when identical signed messages arrive concurrently? |
| Health records | [HealthData](https://github.com/Devil-506/HealthData-Interoperability) | How does an API handle a missing patient reference? |

These are educational prototypes. Several use AI-assisted development. Simulated results and public dataset experiments do not establish clinical performance.
