# JoinUp - Community Events App

<p align="center">
  <img src="./docs/logo.png" alt="JoinUp Logo" width="120" height="120">
</p>

<p align="center">
  <strong>Discover. Connect. Join Up.</strong><br>
  A modern community events app built with React Native & Expo
</p>

---

## 📱 Overview

JoinUp is a feature-rich community events application that helps users discover local events, connect with communities, and build meaningful connections. Built with React Native and Expo for Android (and iOS).

### ✨ Features

- **🏠 Home Feed** - Personalized event recommendations and featured content
- **🔍 Explore** - Browse and search events by category, date, or location
- **👥 Communities** - Join groups based on interests and connect with like-minded people
- **🗺️ Map View** - Discover events near you with an interactive map
- **👤 Profile** - Manage your events, saved items, and communities
- **🔔 Notifications** - Stay updated on events and community activity

### 🎨 Design Philosophy

JoinUp features a warm, energetic design language:
- **Primary Color**: Sunset Orange (#FF6B35) - evoking energy and togetherness
- **Secondary Color**: Deep Teal (#004E64) - providing sophisticated contrast
- **Modern UI** with smooth animations and intuitive navigation
- **Floating tab bar** for a premium mobile experience

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Android Studio (for Android development)
- Expo Go app on your phone (for quick testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/joinup-app.git
   cd joinup-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Add placeholder assets**
   
   Create the following images in the `assets/` folder:
   - `icon.png` (1024x1024)
   - `splash.png` (1284x2778)
   - `adaptive-icon.png` (1024x1024)
   - `favicon.png` (48x48)

4. **Start the development server**
   ```bash
   npx expo start
   ```

5. **Run on Android**
   - Press `a` in the terminal to open in Android emulator
   - Or scan the QR code with Expo Go app

---

## 📁 Project Structure

```
joinup-app/
├── App.js                    # Main entry point
├── app.json                  # Expo configuration
├── package.json              # Dependencies
├── assets/                   # Images, fonts, icons
└── src/
    ├── components/           # Reusable UI components
    │   ├── Button.js
    │   ├── CategoryPill.js
    │   ├── CommunityCard.js
    │   ├── EventCard.js
    │   ├── SearchBar.js
    │   └── SectionHeader.js
    ├── context/              # React Context (state management)
    │   └── AppContext.js
    ├── data/                 # Mock data
    │   └── mockData.js
    ├── navigation/           # Navigation configuration
    │   └── AppNavigator.js
    ├── screens/              # Screen components
    │   ├── HomeScreen.js
    │   ├── ExploreScreen.js
    │   ├── EventDetailScreen.js
    │   ├── CommunitiesScreen.js
    │   ├── MapScreen.js
    │   └── ProfileScreen.js
    └── utils/                # Utilities & theme
        └── theme.js
```

---

## 🎨 Theme Customization

The app's theme is defined in `src/utils/theme.js`:

```javascript
export const Colors = {
  primary: '#FF6B35',      // Main brand color
  secondary: '#004E64',    // Accent color
  // ... more colors
};

export const Typography = {
  h1: { fontSize: 32, fontWeight: '700' },
  // ... more styles
};
```

---

## 📱 Screens

### Home Screen
- Greeting with user's name
- Quick category access
- Featured events carousel
- Upcoming events list
- Popular communities

### Explore Screen
- Search functionality
- Category filtering
- List/Grid view toggle
- Sort by date or popularity

### Event Detail Screen
- Full event information
- Host details
- Attendee progress
- Join/Leave functionality
- Share feature

### Communities Screen
- Discover new communities
- View joined communities
- Featured communities carousel

### Map Screen
- Visual event markers
- Event cards carousel
- Distance indicators

### Profile Screen
- User statistics
- Upcoming/Saved events tabs
- Joined communities
- Settings menu

---

## 🔧 Configuration

### Environment Variables

Create a `.env` file for environment-specific settings:

```env
API_URL=https://api.joinup.app
GOOGLE_MAPS_API_KEY=your_key_here
```

### App Configuration (app.json)

```json
{
  "expo": {
    "name": "JoinUp",
    "slug": "joinup-app",
    "version": "1.0.0",
    "android": {
      "package": "com.joinup.app"
    }
  }
}
```

---

## 🛠️ Building for Production

### Android APK
```bash
npx expo build:android -t apk
```

### Android App Bundle (Play Store)
```bash
npx expo build:android -t app-bundle
```

### Using EAS Build (Recommended)
```bash
npm install -g eas-cli
eas build --platform android
```

---

## 🧪 Testing

```bash
# Run tests
npm test

# Run with coverage
npm test -- --coverage
```

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `expo` | Development platform |
| `@react-navigation/native` | Navigation |
| `@react-navigation/bottom-tabs` | Tab navigation |
| `@react-navigation/stack` | Stack navigation |
| `react-native-safe-area-context` | Safe area handling |
| `react-native-gesture-handler` | Gesture support |
| `@expo/vector-icons` | Icons (Ionicons) |
| `date-fns` | Date formatting |

---

## 🚧 Roadmap

- [ ] Backend API integration
- [ ] User authentication (Firebase/Auth0)
- [ ] Real-time notifications (Push)
- [ ] Payment integration for paid events
- [ ] Chat functionality
- [ ] Event creation workflow
- [ ] Social sharing
- [ ] Dark mode support
- [ ] Internationalization (i18n)
- [ ] Offline support

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👏 Acknowledgments

- Design inspired by Eventbrite, Meetup, and Locals
- Icons from [Ionicons](https://ionic.io/ionicons)
- Images from [Unsplash](https://unsplash.com)

---

<p align="center">
  Made with ❤️ by the JoinUp Team
</p>
