import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa', // very light background
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 3, // subtle shadow for Android
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1f1f1f',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fdfdfd',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  buttonStore: {
    backgroundColor: '#e0e0e0', // soft gray
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonFetch: {
    backgroundColor: '#d1e7dd', // subtle greenish
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonRemove: {
    backgroundColor: '#f8d7da', // soft red
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#333', // dark text instead of white
    fontWeight: 'bold',
    fontSize: 16,
  },
  result: {
    fontSize: 18,
    fontWeight: '500',
    marginTop: 10,
    color: '#1f1f1f',
    textAlign: 'center',
  },
  quickKeyButton: {
    backgroundColor: '#f1f3f5', // very soft neutral
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    color: '#333',
    fontWeight: 'bold',
    textAlign: 'center',
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  quickKeysContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
});

export default styles;
