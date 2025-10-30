import { StatusBar } from 'expo-status-bar';
import { StyleSheet, TouchableOpacity, Text, View, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>Smart Commute</Text>
        <View style={styles.navLinks}>
          <Text style={styles.navText}>Home</Text>
          <Text style={styles.navText}>About</Text>
          <Text style={styles.navText}>Contact Us</Text>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.main}>
        {/* Bus Image */}
        <Image source={require('./assets/bus.png')} style={[styles.busImage, { width: '80%', height: '35%' }]} />

        <Text style={styles.title}>Login to your</Text>
        <Text style={styles.title}>Bus Management</Text>
        <Text style={styles.subtitle}>Select a Role to continue</Text>

        {/* Role Buttons */}
        <TouchableOpacity style={[styles.button, styles.admin]}>
          <Text style={styles.buttonText}>Admin</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.student]}>
          <Text style={styles.buttonText}>Student</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.parent]}>
          <Text style={styles.buttonText}>Parent</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    backgroundColor: '#003366',
    padding: 15,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  navLinks: {
    flexDirection: 'row',
    gap: 15,
  },
  navText: {
    color: '#fff',
    fontSize: 16,
    marginHorizontal: 5,
  },
  main: {
    flex: 1,
    alignItems: 'center',
    // justifyContent: ,
    paddingHorizontal: 20,
  },
  busImage: {
    width: 120,
    height: 120,
    marginBottom: 20,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 41,
    fontWeight: 'bold',
    marginBottom: 10,
    justifyContent: 'center',
    color: '#003366',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
  },
  button: {
    width: '80%',
    padding: 15,
    borderRadius: 8,
    marginVertical: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  admin: {
    backgroundColor: '#800080',
  },
  student: {
    backgroundColor: '#007BFF',
  },
  parent: {
    backgroundColor: '#28A745',
  },
});

// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, TouchableOpacity,Text, View } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// import React from 'react';

// export default function App() {
//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.logo}>Smart Commute</Text>
//         <View style={styles.navLinks}>
//           <Text style={styles.navText}>Home</Text>
//           <Text style={styles.navText}>About</Text>
//           <Text style={styles.navText}>Contact Us</Text>
//         </View>
//       </View>

//       {/* Main Content */}
//       <View style={styles.main}>
//         <Text style={styles.title}>Login to your Bus Management</Text>
//         <Text style={styles.subtitle}>Select a Role to continue</Text>

//         {/* Role Buttons */}
//         <TouchableOpacity style={[styles.button, styles.admin]}>
//           <Text style={styles.buttonText}>Admin</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={[styles.button, styles.student]}>
//           <Text style={styles.buttonText}>Student</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={[styles.button, styles.parent]}>
//           <Text style={styles.buttonText}>Parent</Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// }
// // Add this below your component or in a separate file
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   header: {
//     flexDirection: 'row',
//     backgroundColor: '#003366',
//     padding: 15,
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   logo: {
//     color: '#fff',
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
//   navLinks: {
//     flexDirection: 'row',
//     gap: 15,
//   },
//   navText: {
//     color: '#fff',
//     fontSize: 16,
//     marginHorizontal: 5,
//   },
//   main: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 20,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 10,
//   },
//   subtitle: {
//     fontSize: 16,
//     marginBottom: 30,
//   },
//   button: {
//     width: '80%',
//     padding: 15,
//     borderRadius: 8,
//     marginVertical: 10,
//     alignItems: 'center',
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: '600',
//   },
//   admin: {
//     backgroundColor: '#800080', // Purple
//   },
//   student: {
//     backgroundColor: '#007BFF', // Blue
//   },
//   parent: {
//     backgroundColor: '#28A745', // Green
//   },
// });

