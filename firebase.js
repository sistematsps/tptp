// Substitua os valores abaixo pela sua configuração do Firebase
const firebaseConfig = {
    apiKey: "AIzaSyCc3XpTCx9bNhOPng8WJwHp4NMTVSFqT0w",
    authDomain: "gerenciador-77f3d.firebaseapp.com",
    projectId: "gerenciador-77f3d",
    storageBucket: "gerenciador-77f3d.firebasestorage.app",
    messagingSenderId: "850976780997",
    appId: "1:850976780997:web:4ef37c71147a3c411c36ac",
    measurementId: "G-93N1ZBCP97"
  };

// Inicializa o Firebase
firebase.initializeApp(firebaseConfig);

// Inicializa serviços
const auth = firebase.auth();
const db = firebase.firestore();

// Exemplo: Função para registrar usuário
async function registrarUsuario(email, senha) {
  try {
    const userCredential = await auth.createUserWithEmailAndPassword(email, senha);
    return userCredential.user;
  } catch (error) {
    alert(error.message);
    throw error;
  }
}

// Exemplo: Função para login
async function loginUsuario(email, senha) {
  try {
    const userCredential = await auth.signInWithEmailAndPassword(email, senha);
    return userCredential.user;
  } catch (error) {
    alert(error.message);
    throw error;
  }
}

// Exemplo: Função para adicionar dados ao Firestore
async function adicionarDados(colecao, dados) {
  try {
    await db.collection(colecao).add(dados);
    alert('Dados adicionados!');
  } catch (error) {
    alert(error.message);
    throw error;
  }
}

// Exporte as funções se necessário (para uso com módulos)
// export { registrarUsuario, loginUsuario, adicionarDados };
