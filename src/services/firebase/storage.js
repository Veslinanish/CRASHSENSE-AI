import { db } from "./config";
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { doc, updateDoc, arrayUnion } from "firebase/firestore";

// Initialize Firebase Storage Instance
export const storage = getStorage();

/**
 * 👤 1. USER INTERFACE: Upload Accident Scene Evidence
 * Uploads bystander photos or crash telemetry evidence files directly to an incident's storage bucket,
 * then appends the download URL to the corresponding Firestore emergency document.
 * * @param {string} incidentId - The targeted Firestore emergency document ID
 * @param {File} file - The image/video file object from the device input
 * @param {Function} onProgress - Optional callback function to track upload percentage (0-100)
 * @returns {Promise<string>} The public download URL of the uploaded file
 */
export const uploadAccidentEvidence = (incidentId, file, onProgress = null) => {
  return new Promise((resolve, reject) => {
    // Organize storage path cleanly: public/incidents/{incidentId}/evidence_{timestamp}_{fileName}
    const fileExtension = file.name.split('.').pop();
    const storagePath = `incidents/${incidentId}/evidence_${Date.now()}.${fileExtension}`;
    const storageRef = ref(storage, storagePath);

    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        if (onProgress) {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          onProgress(Math.round(progress));
        }
      },
      (error) => {
        console.error("Accident evidence storage upload failed:", error);
        reject(error);
      },
      async () => {
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          
          // Append the image/video reference URL directly into the Firestore incident record
          const incidentDocRef = doc(db, "emergencies", incidentId);
          await updateDoc(incidentDocRef, {
            evidenceMedia: arrayUnion(downloadURL),
            evidenceUploadedAt: new Date().toISOString()
          });

          resolve(downloadURL);
        } catch (fsError) {
          reject(fsError);
        }
      }
    );
  });
};

/**
 * 🚑 2. AMBULANCE DRIVER INTERFACE: Upload Driver Verification Documents
 * Uploads EMT certifications or driver's licenses securely during the signup flow.
 * * @param {string} driverId - The unique auth UID of the driver
 * @param {File} file - Document file object (PDF or image asset)
 * @returns {Promise<string>} Public download URL for profile attachment
 */
export const uploadDriverVerificationDoc = async (driverId, file) => {
  const fileExtension = file.name.split('.').pop();
  const storagePath = `drivers/${driverId}/verification_doc.${fileExtension}`;
  const storageRef = ref(storage, storagePath);

  const uploadTask = await uploadBytesResumable(storageRef, file);
  return await getDownloadURL(uploadTask.ref);
};

/**
 * 🏥 3. HOSPITAL TRANSFER: Generate and Sync E-Medical Reports
 * Allows the driver or paramedics to upload a generated case file summary, 
 * giving the trauma center access to the patient's stats before the ambulance arrives.
 */
export const uploadHospitalTransferReport = async (incidentId, reportBlob) => {
  const storagePath = `incidents/${incidentId}/paramedic_transfer_summary.pdf`;
  const storageRef = ref(storage, storagePath);

  const uploadTask = await uploadBytesResumable(storageRef, reportBlob);
  const downloadURL = await getDownloadURL(uploadTask.ref);

  // Sync reference to the emergency document so the hospital dashboard alerts immediately
  const incidentDocRef = doc(db, "emergencies", incidentId);
  await updateDoc(incidentDocRef, {
    medicalReportUrl: downloadURL,
    medicalReportSyncedAt: new Date().toISOString()
  });

  return downloadURL;
};