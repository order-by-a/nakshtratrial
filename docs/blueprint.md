# **App Name**: Nakshatra Sentinel

## Core Features:

- Real-time Intrusion Detection: Utilize pre-trained ML models to classify live system logs and detect potential intrusions.
- Trained on multiple cyberattack datasets: Trained on multiple cyberattack datasets (DoS, Probe, R2L, U2R)
- Live system log monitoring: Live system log monitoring (Linux/Windows)
- Threat Intelligence Integration: Enhance threat detection with VirusTotal and AbuseIPDB APIs for reputation scoring, enriching the classification tool with external insights.
- Automated Threat Blocking: Implement an auto-blocking firewall module to automatically block malicious IPs identified by the system, isolating potential threats.
- Multi-Channel Alerting System: Configure automated alerts via Email (SMTP-Gmail) and Telegram Bot to notify administrators of detected threats in real-time.
- Role-Based Access Control (RBAC): Implement user roles (Viewer, Analyst, Admin) to control access to different features and data within the application, securing sensitive functions.
- Modern Dark-Mode and light mode Dashboard (switchable): Design a responsive, dark-themed dashboard and light mode dashboard for visualizing threat feeds, system status, and attack classification results.
- use database for storing data: use database for storing data
- Auto-training and retraining modules with logs: Auto-training and retraining modules with logs
- take full control of the system to analyse and detect all malicious and threat link and content and send a alert and block that ip and link and content: take full control of the system to analyse and detect all malicious and threat link and content and send a alert and block that ip and link and content
- Loading Screen: Include loading screen functionality via the included `loading.html` template file.

## Style Guidelines:

- Primary color: Dark blue (#30475E) to convey security and trust, complementing the dark mode aesthetic.
- Background color: Very dark gray (#16161D), almost black, enhancing readability and reducing eye strain in dark mode.
- Accent color: Electric cyan (#7DF9FF) to highlight critical alerts, interactive elements, and call-to-action buttons.
- Headline font: 'Space Grotesk', sans-serif, for a techy, modern feel in titles and headers.
- Body font: 'Inter', sans-serif, ensuring legibility and clean presentation for body text and system logs.
- Code font: 'Source Code Pro', monospaced, to clearly display configuration files and logs.
- Use consistent and minimalist icons from a library like Font Awesome for indicating alert severity, data sources, and control actions.
- Incorporate subtle animations, such as transitions on data updates or loading indicators, to provide feedback without overwhelming the user.