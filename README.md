# PomodoroUI

Application de timer Pomodoro construite avec Expo, React Native et TypeScript.

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm start

# Lancer sur Android
npm run android

# Lancer sur iOS
npm run ios
```

## 📁 Structure du projet

```
src/
├── components/       # Composants réutilisables
│   ├── AppHeader.tsx
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Chip.tsx
│   ├── EmptyState.tsx
│   ├── FAB.tsx
│   ├── Icon.tsx
│   ├── ProgressRing.tsx
│   ├── SectionHeader.tsx
│   ├── SessionListItem.tsx
│   ├── SliderRow.tsx
│   ├── StatTile.tsx
│   └── ToggleRow.tsx
│
├── modals/           # Écrans modaux
│   ├── AdvancedFilterModal.tsx
│   └── NewSessionSheet.tsx
│
├── navigation/       # Configuration navigation
│   ├── BottomTabNavigator.tsx
│   ├── RootNavigator.tsx
│   └── types.ts
│
├── screens/          # Écrans principaux
│   ├── DashboardScreen.tsx
│   ├── EndOfSessionScreen.tsx
│   ├── SessionRunningScreen.tsx
│   ├── SessionsScreen.tsx
│   ├── SettingsScreen.tsx
│   └── StatisticsScreen.tsx
│
├── store/            # État global
│   └── AppContext.tsx
│
├── theme/            # Design system
│   ├── colors.ts
│   ├── shadows.ts
│   ├── spacing.ts
│   └── typography.ts
│
└── utils/            # Utilitaires
    ├── dateGrouping.ts
    ├── formatTime.ts
    ├── mockData.ts
    └── statsCalculations.ts
```

## 🎨 Design System

### Couleurs
- **Primary**: `#5B9BD5` - Bleu moyen (AppBar, boutons primaires)
- **Accent**: `#FF7F50` - Orange (FAB "Start")
- **Background**: `#F5F6F8` - Gris très clair
- **Surface**: `#FFFFFF` - Blanc (Cards)

### Typographie
- Titres: Bold
- Corps: Regular
- Textes secondaires: Gris

### Espacements
- Padding écran: 16px
- Padding carte: 16px
- Border radius: 16px (cartes)

## 🧩 Composants

### AppHeader
Barre de navigation bleue avec titre centré et icônes optionnelles.

### Card
Conteneur blanc avec coins arrondis et ombre légère.

### Chip
Bouton de filtre avec états normal/sélectionné.

### Button
Boutons multi-variantes: Primary, Secondary, Danger, Ghost.

### ToggleRow
Ligne de paramètre avec switch.

### StatTile
Petite carte KPI pour afficher des statistiques.

### SessionListItem
Élément de liste pour l'historique des sessions.

### ProgressRing
Cercle de progression SVG pour le timer.

### FAB
Bouton d'action flottant orange.

## 📱 Navigation

- **Bottom Tabs**: Dashboard, Sessions, Statistics, Settings
- **Stack Navigator**: Écrans modaux et détails

## 💾 Persistance

Les paramètres sont sauvegardés localement via AsyncStorage.

## 🔧 Technologies

- Expo SDK 50
- React Navigation 6
- React Native Gesture Handler
- React Native SVG
- AsyncStorage
- TypeScript

## 📄 License

MIT
