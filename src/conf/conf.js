const conf = {
  appwriteUrl: process.env.REACT_APP_APPWRITE_URL,
  appwriteProjectId: process.env.REACT_APP_APPWRITE_PROJECT_ID,
  appwriteDatabaseId: process.env.REACT_APP_APPWRITE_DATABASE_ID,
  appwriteCollectionId: process.env.REACT_APP_APPWRITE_COLLECTION_ID,
  appwriteBucketId: process.env.REACT_APP_APPWRITE_BUCKET_ID,
};

// Optional: Debug log (only for development)
console.log("✅ Appwrite Config:", conf);

export default conf;
