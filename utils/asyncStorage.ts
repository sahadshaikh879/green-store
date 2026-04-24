import AsyncStorage from "@react-native-async-storage/async-storage";

// Set an item in AsyncStorage
export const setItemAsyncStorage = async <T>(
  key: string,
  value: T,
): Promise<void> => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Error setting item", error);
  }
};

// Get a single item from AsyncStorage
export const getItemAsyncStorage = async <T>(
  key: string,
): Promise<T | null> => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value != null ? (JSON.parse(value) as T) : null;
  } catch (error) {
    console.error("Error getting item", error);
    return null;
  }
};

// Get multiple items from AsyncStorage
export const getMultipleItemsAsyncStorage = async <T>(
  keys: string[],
): Promise<[string, T | null][]> => {
  try {
    const items = await AsyncStorage.multiGet(keys);
    return items.map(([key, value]) => [
      key,
      value ? (JSON.parse(value) as T) : null,
    ]);
  } catch (error) {
    console.error("Error getting multiple items", error);
    return [];
  }
};

// Remove an item from AsyncStorage
export const removeItemAsyncStorage = async (key: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error("Error removing item", error);
  }
};

// Clear all AsyncStorage items
export const clearAllAsyncStorage = async (): Promise<void> => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error("Error clearing AsyncStorage", error);
  }
};
