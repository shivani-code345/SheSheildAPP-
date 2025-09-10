/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

// import { NewAppScreen } from '@react-native/new-app-screen';
// import { StatusBar, StyleSheet, useColorScheme, View, Text } from 'react-native';
// import {
//   SafeAreaProvider,
//   useSafeAreaInsets,
// } from 'react-native-safe-area-context';

// const App = () => {
//   return (
//     <View>
//       <Text style={{fontSize:30}}>my name is shivani </Text> 
//     </View>
//   );
// };

// export default App;

// App.tsx
import React, { useState } from "react";


import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Switch,
  Alert,
  StyleSheet,
} from "react-native";
// import {
//   MaterialCommunityIcons,
//   Feather,
//   AntDesign,
//   FontAwesome,
// } from "react-native"; // ✅ works with Expo

const App = () => {
  const [userData, setUserData] = useState({
    name: "Aisha Khan",
    email: "aisha.khan@example.com",
    phone: "+1 (555) 123-4567",
    address: "123 Safety Street, Secure City",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900",
  });

  const [emergencyContacts, setEmergencyContacts] = useState([
    { id: 1, name: "Mother", phone: "+1 (555) 987-6543", isPrimary: true },
    { id: 2, name: "Father", phone: "+1 (555) 456-7890", isPrimary: false },
    { id: 3, name: "Friend", phone: "+1 (555) 234-5678", isPrimary: false },
  ]);

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: true,
    biometricLogin: false,
    locationSharing: true,
    anonymousReporting: true,
  });

  const [newContact, setNewContact] = useState({ name: "", phone: "" });

  const handleAddContact = () => {
    if (!newContact.name || !newContact.phone) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    const contact = {
      id: emergencyContacts.length + 1,
      name: newContact.name,
      phone: newContact.phone,
      isPrimary: false,
    };
    setEmergencyContacts([...emergencyContacts, contact]);
    setNewContact({ name: "", phone: "" });
    Alert.alert("Success", "Emergency contact added");
  };

  const togglePrimaryContact = (id: number) => {
    setEmergencyContacts(
      emergencyContacts.map((c) => ({
        ...c,
        isPrimary: c.id === id,
      }))
    );
  };

  const removeContact = (id: number) => {
    setEmergencyContacts(emergencyContacts.filter((c) => c.id !== id));
  };

  const toggleSecuritySetting = (setting: keyof typeof securitySettings) => {
    setSecuritySettings({
      ...securitySettings,
      [setting]: !securitySettings[setting],
    });
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>My Profile</Text>
      </View>

      {/* Profile Section */}
      <View style={styles.center}>
        <View>
          <Image source={{ uri: userData.avatar }} style={styles.avatar} />
          <TouchableOpacity style={styles.cameraBtn}>
            {/* <Feather name="camera" size={20} color="white" /> */}
          </TouchableOpacity>
        </View>
        <Text style={styles.name}>{userData.name}</Text>
        <Text style={styles.email}>{userData.email}</Text>
        <TouchableOpacity style={styles.editBtn}>
          {/* <Feather name="edit-3" size={16} color="white" /> */}
          <Text style={styles.editText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Personal Info */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          {/* <AntDesign name="user" size={24} color="#FF4081" /> */}
          <Text style={styles.sectionTitle}>Personal Information</Text>
        </View>
        <View style={styles.card}>
          <TextInput
            value={userData.name}
            style={styles.input}
            onChangeText={(t) => setUserData({ ...userData, name: t })}
          />
          <TextInput
            value={userData.email}
            style={styles.input}
            onChangeText={(t) => setUserData({ ...userData, email: t })}
          />
          <TextInput
            value={userData.phone}
            style={styles.input}
            onChangeText={(t) => setUserData({ ...userData, phone: t })}
          />
          <TextInput
            value={userData.address}
            style={[styles.input, { height: 60 }]}
            multiline
            onChangeText={(t) => setUserData({ ...userData, address: t })}
          />
        </View>
      </View>

      {/* Emergency Contacts */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          {/* <Feather name="phone" size={24} color="#FF4081" /> */}
          <Text style={styles.sectionTitle}>Emergency Contacts</Text>
        </View>
        <View style={styles.card}>
          {emergencyContacts.map((contact) => (
            <View key={contact.id} style={styles.contactRow}>
              <View>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactPhone}>{contact.phone}</Text>
              </View>
              <View style={styles.row}>
                <TouchableOpacity
                  onPress={() => togglePrimaryContact(contact.id)}
                  style={[
                    styles.primaryBtn,
                    { backgroundColor: contact.isPrimary ? "#FF4081" : "#ccc" },
                  ]}
                >
                  <Text style={{ color: contact.isPrimary ? "#fff" : "#333" }}>
                    {contact.isPrimary ? "Primary" : "Set Primary"}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => removeContact(contact.id)}>
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

          {/* Add Contact */}
          <View>
            <TextInput
              placeholder="Contact Name"
              value={newContact.name}
              style={styles.input}
              onChangeText={(t) => setNewContact({ ...newContact, name: t })}
            />
            <TextInput
              placeholder="Phone Number"
              value={newContact.phone}
              style={styles.input}
              onChangeText={(t) => setNewContact({ ...newContact, phone: t })}
            />
            <TouchableOpacity onPress={handleAddContact} style={styles.addBtn}>
              <Text style={{ color: "#fff", fontWeight: "bold" }}>
                Add Contact
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Security Settings */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          {/* <FontAwesome name="shield" size={24} color="#FF4081" /> */}
          <Text style={styles.sectionTitle}>Security Settings</Text>
        </View>
        <View style={styles.card}>
          {Object.entries(securitySettings).map(([key, value]) => (
            <View key={key} style={styles.settingRow}>
              <Text style={styles.settingLabel}>{key}</Text>
              <Switch
                value={value}
                onValueChange={() =>
                  toggleSecuritySetting(key as keyof typeof securitySettings)
                }
                trackColor={{ false: "#ccc", true: "#FF4081" }}
              />
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    backgroundColor: "#FF4081",
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerText: { color: "#fff", fontSize: 22, fontWeight: "bold", textAlign: "center" },
  center: { alignItems: "center", marginVertical: 20 },
  avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: "#FF4081" },
  cameraBtn: { position: "absolute", bottom: 0, right: 0, backgroundColor: "#7C4DFF", padding: 6, borderRadius: 20 },
  name: { fontSize: 20, fontWeight: "bold", marginTop: 10 },
  email: { color: "#666" },
  editBtn: { flexDirection: "row", backgroundColor: "#7C4DFF", padding: 10, borderRadius: 20, marginTop: 10 },
  editText: { color: "#fff", marginLeft: 5 },
  section: { margin: 15 },
  sectionHeader: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  sectionTitle: { marginLeft: 10, fontSize: 18, fontWeight: "bold", color: "#333" },
  card: { backgroundColor: "#f9f9f9", padding: 15, borderRadius: 10 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 8, padding: 10, marginBottom: 10, backgroundColor: "#fff" },
  contactRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  contactName: { fontWeight: "bold" },
  contactPhone: { color: "#666" },
  row: { flexDirection: "row", alignItems: "center" },
  primaryBtn: { padding: 6, borderRadius: 15, marginRight: 10 },
  removeText: { color: "red" },
  addBtn: { backgroundColor: "#7C4DFF", padding: 12, borderRadius: 10, alignItems: "center" },
  settingRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginVertical: 5 },
  settingLabel: { fontSize: 16, color: "#333" },
});

export default App;
