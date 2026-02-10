import { Client, Databases } from "appwrite";
import conf from '../../conf/conf.js';

const client = new Client()
  .setEndpoint(conf.appwriteUrl)
  .setProject(conf.appwriteProjectId);

const databases = new Databases(client);

export const getPosts = async () => {
  try {
    if (!conf.appwriteDatabaseId || !conf.appwriteCollectionId) {
      console.error('Missing Appwrite configuration:', {
        databaseId: conf.appwriteDatabaseId,
        collectionId: conf.appwriteCollectionId
      });
      return [];
    }

    const response = await databases.listDocuments(
      conf.appwriteDatabaseId,
      conf.appwriteCollectionId
      // , [Query.limit(10)] // optional for pagination
    );

    return response.documents;
  } catch (error) {
    console.error('Failed to fetch posts:', {
      message: error.message,
      code: error.code,
      response: error.response,
    });
    return [];
  }
};
