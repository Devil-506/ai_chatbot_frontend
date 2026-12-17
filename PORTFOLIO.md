# Biomedical engineering projects

I explore how sensor signals become engineering decisions, from simulating a device to testing what happens when data quality or operating conditions change.

## Selected work

### [E-Nose Digital Twin](https://github.com/Devil-506/Enose-Digital-Twin-Pro)

A virtual electronic nose links a sensor chamber, ESP32 firmware, a browser console and a classification service. The [simulation benchmark](https://github.com/Devil-506/Enose-Digital-Twin-Pro/blob/main/docs/simulation-benchmark.json) separates subjects used for training from those used for evaluation. The classifier only accepts simulated runs.

### [CardioSignal AI](https://github.com/Devil-506/CardioSignal-AI)

How much does a shorter recording change rhythm classification? The [paired experiment](https://github.com/Devil-506/CardioSignal-AI/blob/main/docs/validation.json) compares 8-second and 20-second synthetic ECG windows. A separate [MIT-BIH benchmark](https://github.com/Devil-506/CardioSignal-AI/blob/main/public_benchmark.py) evaluates beat detection on recorded signals.

### [EdgeAI Benchmark Lab](https://github.com/Devil-506/EdgeAI-Benchmark-Lab)

A smaller model can run more slowly. The [CPU measurements](https://github.com/Devil-506/EdgeAI-Benchmark-Lab/blob/main/docs/validation.json) compare FP32 and INT8 inference across three batch sizes, including latency, storage and numerical differences.

## Interactive demo

[Open ConnectCare](https://ai-chatbot-frontend-bay.vercel.app/?demo) to try a French-language chat interface. Select the robot in the upper-right corner, then **Vocabulaire** for a scripted ECG example. Messages in demo mode stay in the browser. Use fictional examples only.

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
