# Guia de Compilação - APK Balcão Seguro

## 📱 Requisitos

- Node.js 18+
- Java JDK 11+
- Android SDK (API 33+)
- Expo CLI

## 🔧 Instalação Local

### 1. Extrair o projeto
```bash
unzip balcao-seguro-v1.1.5-github-pronto.zip
cd balcao-seguro
```

### 2. Instalar dependências
```bash
npm install
```

### 3. Compilar o APK

#### Opção A: Com Expo EAS (Recomendado)
```bash
npm install -g eas-cli
eas build --platform android --local
```

#### Opção B: Local com Gradle
```bash
npx expo prebuild --clean
cd android
./gradlew assembleRelease
cd ..
```

### 4. Localizar o APK
```
android/app/build/outputs/apk/release/app-release.apk
```

## 🚀 Compilação Automática (GitHub Actions)

A compilação ocorre automaticamente quando:
- Você faz push para `main` ou `build-apk`
- Você dispara manualmente em "Actions"

O APK será disponibilizado em:
1. **Artifacts** - disponível por 30 dias
2. **Releases** - versão permanente com tag

## 📋 Variáveis de Ambiente (Opcional)

Se precisar de variáveis sensíveis, adicione em Settings → Secrets:
```
KEYSTORE_PASSWORD
KEY_PASSWORD
KEYSTORE_ALIAS
```

## ⚠️ Troubleshooting

### Erro: "No Java or JDK found"
```bash
sudo apt-get install openjdk-11-jdk
export JAVA_HOME=/usr/lib/jvm/java-11-openjdk
```

### Erro: "Android SDK not found"
Configure o ANDROID_HOME:
```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools
```

### Erro: "node_modules not found"
```bash
npm install --legacy-peer-deps
```

## 📊 Versão Atual
- **App**: Balcão Seguro v1.1.5
- **Package**: com.balcaoseguro.app
- **Build Type**: APK (Release)

---

Para dúvidas, consulte: https://docs.expo.dev/
