# Habib Lahmar — Portfolio de génie biomédical

**Élève ingénieur en dernière année · Technologies Innovantes en Santé · ISTMT, Tunis**  
Instrumentation biomédicale · Traitement du signal et de l'image · Intelligence artificielle · IoT et systèmes embarqués

[GitHub](https://github.com/Devil-506) · [Interactive demonstrations](#expériences-interactives)

Ce portfolio accompagne mes candidatures en Master. Il distingue les projets académiques, les expériences numériques reproductibles et les pistes de recherche. Les prototypes médicaux ne constituent pas des dispositifs cliniquement validés.

## Parcours conseillé pour un jury

| Projet | Compétence principale | État et accès |
| --- | --- | --- |
| [SafeWatch](https://github.com/Devil-506/safewatch) | Acquisition IMU, architecture IoT et traitement temporel | Code public ; expérience de qualité du signal ; inférence non validée |
| [DICOM](https://github.com/Devil-506/DICOM) | Imagerie, unités Hounsfield, ROI et classification | Code public ; visionneuse locale et expériences documentées |
| [E-Nose Digital Twin](https://github.com/Devil-506/Enose-Digital-Twin-Pro) | Capteurs, simulation et apprentissage supervisé | Code public ; modèle évalué sur données simulées |
| [CardioSignal AI](https://github.com/Devil-506/CardioSignal-AI) | ECG, filtrage, QRS et HRV | Code public ; validation synthétique et benchmark exploratoire distinct |
| [UniFix — étude de cas](#unifix--gestion-de-la-maintenance) | API REST, PostgreSQL, gestion par rôle | Projet collectif ; sources privées |
| [NeuroGuard — proposition de PFE](#neuroguard--proposition-de-pfe) | Signaux peropératoires, IA embarquée | Projet envisagé ; validation à réaliser |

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

## UniFix — gestion de la maintenance

Projet collectif réalisé à l'ISTMT : Sarra Bellakhal, Olfa Boutiti et Habib Lahmar. L'objectif est de centraliser le signalement, l'affectation et le suivi des interventions de maintenance universitaire.

- Architecture : client web, API REST Node.js, PostgreSQL et gestion des accès selon le rôle.
- Flux : signalement par étudiant ou enseignant → affectation administrative → intervention du technicien → suivi et historique.
- Sécurité : sessions serveur, mots de passe hachés, invitations temporaires et contrôles d'accès côté API.
- Vérification : le dépôt API contient une suite de tests HTTP nécessitant une base de test isolée. Aucun résultat de test nouveau n'est revendiqué ici.

Les dépôts applicatifs restent privés afin de protéger le travail collectif et les paramètres d'exploitation. Aucun compte réel, identifiant ni donnée institutionnelle n'est publié.

## NeuroGuard — proposition de PFE

Sujet envisagé : explorer la faisabilité d'une aide peropératoire au suivi de facteurs associés au risque de troubles cognitifs postopératoires, à partir de signaux physiologiques (EEG, ECG, SpO₂ et paramètres hémodynamiques).

Le plan de recherche prévoit une comparaison avec des modèles de référence, une séparation des données par patient, des mesures de latence sur matériel embarqué et une validation avec un spécialiste. Il ne s'agit pas d'un produit achevé ni d'une prédiction cliniquement validée. Les résultats, la disponibilité des données et la faisabilité restent à établir.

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
