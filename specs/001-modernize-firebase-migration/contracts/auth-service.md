# AuthService Contract (Singleton)

## Responsibility
Manages user authentication and session state using Firebase Authentication.

## Interface
- **`login(email, password)`**:
  - `email` (String): The user's email address.
  - `password` (String): The user's password.
  - Returns: `Promise<User>` or `Error`.
- **`logout()`**:
  - Returns: `Promise<void>`.
- **`onAuthStateChanged(callback)`**:
  - `callback` (Function): Executed whenever the authentication state changes.
  - Returns: `Unsubscribe` function.
- **`getCurrentUser()`**:
  - Returns: `User | null`.

## Implementation Details
- Uses Firebase Auth SDK.
- Replaces legacy Bcrypt/MD5 authentication.
- Stores user state in a private variable within the Singleton.
