# Star Wars Characters App

A React Native (Expo) application that fetches Star Wars characters from the SWAPI and displays them in a clean, responsive interface with offline support.

## Features

- Fetches Star Wars characters from the SWAPI People endpoint
- Displays characters using `FlatList`
- Character detail screen
- Loading and error handling
- Offline support using AsyncStorage
- Global state management using React Context
- Built with TypeScript

---

## Tech Stack

- React Native (Expo)
- TypeScript
- React Navigation
- React Context API
- Axios
- AsyncStorage
- Expo Vector Icons

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the application

```bash
npx expo start
```

Run the application using:

- Expo Go
- Android Emulator
- iOS Simulator

---

## Project Structure

```text
src
├── api
├── context
├── hooks
├── navigation
├── screens
├── storage
├── types
└── utils
```

---

## Implementation Notes

- **React Context** is used to manage the application's global state.
- **AsyncStorage** caches the last successful API response, allowing previously loaded data to be displayed when the device is offline.
- The application handles:
  - Loading state while fetching data.
  - Error state when the request fails.
  - Automatic fallback to cached data when available.
- The UI is designed to provide a consistent experience across both iOS and Android.

---

## API

The application uses the public Star Wars API:

```text
https://swapi.info/api/people
```

No API key is required.

---

# Testing

## 1. Successful API Request

### Steps

1. Launch the application with an active internet connection.
2. Ensure the API endpoint is valid.

### Expected Result

- Loading indicator is displayed.
- Characters are successfully loaded.
- Data is saved to AsyncStorage.

---

## 2. Character Details

### Steps

1. Tap any character from the list.

### Expected Result

- Navigates to the Character Detail screen.
- Displays the selected character's information.

---

## 3. Loading State

### Steps

Temporarily add a delay inside `fetchCharacters()`.

```ts
await new Promise((resolve) => setTimeout(resolve, 1000));
```

### Expected Result

- A loading indicator is displayed while waiting for the API response.

---

## 4. API Failure (No Cached Data)

This verifies that the application correctly displays the error screen when the API request fails and **no cached data** is available.

### Why changing the API URL alone does not show the error screen

Simply changing the API URL to an invalid endpoint is **not enough** if the application has already been opened successfully.

When the API request fails, the application automatically checks AsyncStorage for previously cached data.

Application flow:

```text
API Request
     │
     ▼
Request Fails
     │
     ▼
Check AsyncStorage
     │
     ▼
Cache Exists?
 ├── Yes → Display cached data with an informational banner.
 └── No  → Display the error screen.
```

Therefore, if cached data already exists, the application behaves correctly by displaying the previously cached characters instead of the error screen.

### Steps

1. Temporarily simulate an empty cache by modifying `CharacterProvider.tsx`.

Replace:

```ts
const cache = await getCharacters();
```

with:

```ts
const cache: Character[] = [];
```

2. Change the API endpoint in `swapi.ts`.

From:

```text
https://swapi.info/api
```

To:

```text
https://swapi.info/apis
```

3. Launch the application.

### Expected Result

- Loading indicator appears.
- API request fails.
- No cached data is available.
- The error screen is displayed.
- The **Try Again** button is available.

### Restore

After testing, restore:

```ts
const cache = await getCharacters();
```

and restore the correct API endpoint.

---

## 5. API Failure (Cached Data Available)

This verifies the offline caching functionality.

### Steps

1. Restore the correct API endpoint.

```text
https://swapi.info/api
```

2. Launch the application successfully to populate AsyncStorage.
3. Change the API endpoint back to an invalid URL.

```text
https://swapi.info/apis
```

4. Restart the application.

### Expected Result

- API request fails.
- Cached data is loaded from AsyncStorage.
- The character list is displayed.
- An informational banner indicates that cached data is being shown because the latest data could not be retrieved.
