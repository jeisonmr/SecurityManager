import { BrowserRouter, Route, Routes } from "react-router";
import { FileCipherProvider } from "../context/FileCipherContext";

// import Panel from "@views/Panel";
import GenerationPasswordView from "@views/GenerationPasswordView";
import SelectFilesView from "@views/SelectFilesView";
import EncryptPasswordView from "@views/EncryptPasswordView";
import DownloadEncryptedFileView from "@views/DownloadEncryptedFileView";
import RecoverFileView from "@views/RecoverFileView";
// import GenerateHashesView from "@views/GenerateHashesView";
// import CompareHashesView from "@views/CompareHashesView";
// import VerifyFileIntegrityView from "@views/VerifyFileIntegrityView";
// import DetectDocumentChangesView from "@views/DetectDocumentChangesView";
// import SignMessagesView from "@views/SignMessagesView";
// import GenerateKeyPairsView from "@views/GenerateKeyPairsView";
// import VerifySignaturesView from "@views/VerifySignaturesView";
// import VerifyContentView from "@views/VerifyContentView";
// import GenerateTOTPView from "@views/GenerateTOTPView";
// import RegisterAccountsQRView from "@views/RegisterAccountsQRView";
// import ValidateCodesView from "@views/ValidateCodesView";
import Panel from "@views/Panel";
import Home from "@views/home";
import EncryptFilePasswordView from "../views/EncryptFilePasswordView";
import DecryptPasswordView from "../views/DecryptPasswordView";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <FileCipherProvider>
        <Routes>
        <Route path="/" element={<Home />}>
          <Route index element={<Panel />} />
          <Route path="gestor-de-contrasenas/generacion-de-contrasenas-seguras" element={<GenerationPasswordView />} />
          {/* <Route path="gestor-de-contrasenas/cifrado-de-contrasenas-seguras" element={<EncryptionStoredPasswordView/>} /> */}
          <Route path="/gestor-de-contrasenas/encriptar-contrasenas" element={<EncryptPasswordView />} />
          <Route path="/gestor-de-contrasenas/desencriptar-contrasenas" element={<DecryptPasswordView />} />
          <Route path="cifrador-y-descifrador-de-archivos/seleccionar-archivo" element={<SelectFilesView />} />
          <Route path="cifrador-y-descifrador-de-archivos/cifrar-archivo" element={<EncryptFilePasswordView />} />
          <Route path="cifrador-y-descifrador-de-archivos/descargar-archivo-cifrado" element={<DownloadEncryptedFileView />} />
          <Route path="cifrador-y-descifrador-de-archivos/recuperar-archivo" element={<RecoverFileView />} />
          {/* <Route path="generador-y-verificador-de-hashes/generar-hashes" element={<GenerateHashesView />} /> */}
          {/* <Route path="generador-y-verificador-de-hashes/comparar-hashes" element={<CompareHashesView />} /> */}
          {/* <Route path="/generador-y-verificador-de-hashes/verificar-integridad-de-archivos" element={<VerifyFileIntegrityView />} /> */}
          {/* <Route path="/generador-y-verificador-de-hashes/detectar-modificaciones-en-documentos" element={<DetectDocumentChangesView />} /> */}
          {/* <Route path="/firmador-y-verificador-digital/firmar-mensajes" element={<SignMessagesView />} /> */}
          {/* <Route path="/firmador-y-verificador-digital/generar-pares-de-claves" element={<GenerateKeyPairsView />} /> */}
          {/* <Route path="/firmador-y-verificador-digital/verificar-firmas" element={<VerifySignaturesView />} /> */}
          {/* <Route path="/firmador-y-verificador-digital/comprobar-contenido" element={<VerifyContentView />} /> */}
          {/* <Route path="/aplicacion-de-autenticacion-2fa/generar-codigos-totp" element={<GenerateTOTPView />} /> */}
          {/* <Route path="/aplicacion-de-autenticacion-2fa/registrar-cuentas-via-qr" element={<RegisterAccountsQRView />} /> */}
          {/* <Route path="/aplicacion-de-autenticacion-2fa/validar-codigos" element={<ValidateCodesView />} /> */}
        </Route>
        <Route path="*" element={<div>404 - Página no encontrada</div>} />
        </Routes>
      </FileCipherProvider>
    </BrowserRouter>
  );
};
