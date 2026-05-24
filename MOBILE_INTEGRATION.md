# 📱 Mobile App Integration Guide

## Using Shared Services in Mobile App

### 1. Installation

```bash
cd mobile
npm install axios
# AsyncStorage already installed
```

### 2. Create Mobile API Service

Replace `mobile/services/api.js`:

```javascript
// mobile/services/api.js
import { apiClient, AuthService, MaterialsService, GitHubService } from '../../shared/index.js';

// Re-export for backwards compatibility
export { apiClient, AuthService, MaterialsService, GitHubService };
export default apiClient;
```

### 3. Setup Environment Configuration

Create `mobile/.env.local`:
```env
API_URL=http://192.168.1.100:5000/api
GITHUB_CLIENT_ID=your_github_client_id
```

Or update `mobile/app.json`:
```json
{
  "expo": {
    "name": "Learning Support Platform",
    "slug": "learning-support-platform",
    "version": "1.0.0",
    "assetBundlePatterns": [
      "**/*"
    ],
    "extra": {
      "apiUrl": "http://192.168.1.100:5000/api",
      "githubClientId": "your_github_client_id"
    }
  }
}
```

### 4. Update Mobile Screens

#### Login Screen
```javascript
// mobile/screens/LoginScreen.js
import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import { AuthService } from '../services/api';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await AuthService.login(email, password);
      // Navigate to home
      navigation.navigate('Home');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, padding: 10, marginVertical: 10 }}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, padding: 10, marginVertical: 10 }}
      />
      {error && <Text style={{ color: 'red' }}>{error}</Text>}
      <TouchableOpacity
        onPress={handleLogin}
        disabled={loading}
        style={{ backgroundColor: '#4CAF50', padding: 15, borderRadius: 5 }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>
          {loading ? 'Logging in...' : 'Login'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
```

#### Home Screen
```javascript
// mobile/screens/HomeScreen.js
import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, ActivityIndicator } from 'react-native';
import { MaterialsService } from '../services/api';

export default function HomeScreen() {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadMaterials();
  }, []);

  const loadMaterials = async () => {
    try {
      setLoading(true);
      const data = await MaterialsService.getAll();
      setMaterials(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <ActivityIndicator size="large" />;
  if (error) return <Text>{error}</Text>;

  return (
    <FlatList
      data={materials}
      keyExtractor={item => item._id}
      renderItem={({ item }) => (
        <View style={{ padding: 10, borderBottomWidth: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{item.title}</Text>
          <Text>{item.description}</Text>
        </View>
      )}
    />
  );
}
```

### 5. GitHub OAuth Integration in Mobile

```javascript
// mobile/screens/LoginScreen.js (updated for GitHub)
import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as AuthSession from 'expo-auth-session';
import { AuthService } from '../services/api';

const redirectUrl = AuthSession.getRedirectUrl();

export default function LoginScreen({ navigation }) {
  const [loading, setLoading] = useState(false);

  const handleGitHubLogin = async () => {
    setLoading(true);
    try {
      const clientId = 'your_github_client_id';
      const scopes = ['user:email'];
      
      const authUrl = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUrl}&scope=${scopes.join(',')}`;
      
      const result = await WebBrowser.openBrowserAsync(authUrl);
      
      if (result.type === 'success') {
        // Extract code from redirect URL and exchange for token
        const code = extractCodeFromUrl(result.url);
        const response = await AuthService.githubCallback(code);
        
        // Navigate to home
        navigation.navigate('Home');
      }
    } catch (error) {
      console.error('GitHub login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <TouchableOpacity
        onPress={handleGitHubLogin}
        disabled={loading}
        style={{ backgroundColor: '#333', padding: 15, borderRadius: 5 }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>
          {loading ? 'Connecting...' : 'Login with GitHub'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
```

### 6. Offline Support (Optional but Recommended)

```javascript
// mobile/services/offline.js
import AsyncStorage from '@react-native-async-storage/async-storage';

export class OfflineService {
  static async queueOperation(operation) {
    try {
      const queue = await AsyncStorage.getItem('offline_queue');
      const operations = queue ? JSON.parse(queue) : [];
      operations.push({
        ...operation,
        timestamp: Date.now(),
      });
      await AsyncStorage.setItem('offline_queue', JSON.stringify(operations));
    } catch (error) {
      console.error('Failed to queue operation:', error);
    }
  }

  static async getQueue() {
    try {
      const queue = await AsyncStorage.getItem('offline_queue');
      return queue ? JSON.parse(queue) : [];
    } catch (error) {
      return [];
    }
  }

  static async clearQueue() {
    await AsyncStorage.removeItem('offline_queue');
  }

  static async syncQueue() {
    const operations = await this.getQueue();
    
    for (const op of operations) {
      try {
        switch (op.type) {
          case 'create_material':
            await MaterialsService.create(op.data);
            break;
          case 'update_material':
            await MaterialsService.update(op.id, op.data);
            break;
          // Handle other operations
        }
      } catch (error) {
        console.error('Sync failed for operation:', op, error);
      }
    }
    
    await this.clearQueue();
  }
}
```

### 7. File Structure After Integration

```
mobile/
├── screens/
│   ├── LoginScreen.js       (updated with AuthService)
│   ├── RegisterScreen.js    (updated)
│   ├── HomeScreen.js        (updated with MaterialsService)
│   └── DetailScreen.js      (updated)
├── services/
│   ├── api.js               (imports from shared)
│   └── offline.js           (new, for offline support)
├── App.js                   (routing setup)
├── app.json                 (with API_URL config)
├── package.json
└── index.js
```

---

## Testing Mobile Integration

```bash
cd mobile
npm start

# Test on Android
npm run android

# Test on iOS
npm run ios

# Test flows:
1. Login screen → uses AuthService.login()
2. Home screen → loads materials with MaterialsService.getAll()
3. Detail screen → uses MaterialsService.getById()
4. GitHub OAuth → uses AuthService.githubCallback()
```

---

## Important Notes

1. **IP Address**: For development on mobile, use actual machine IP (e.g., 192.168.1.100) instead of localhost
   ```
   Default: http://192.168.1.100:5000/api
   ```

2. **AsyncStorage**: Mobile app uses AsyncStorage for token storage (transparent to developers)

3. **WebBrowser**: Use expo-web-browser for GitHub OAuth flow

4. **Network**: Ensure device is on same network as backend server

---

## Benefits

✅ Code reuse with web app
✅ Native mobile experience
✅ Offline support capability
✅ Consistent API handling
✅ Easy to maintain
