import conf from '../../conf/conf.js';
import { Client, ID, Query, Databases, Storage, Permission, Role } from "appwrite";

export class Service {
  client = new Client();
  databases;
  bucket;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);

    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
  }

  async createPost({ title, slug, content, featuredImage, status, userid }) {
    try {
      return await this.databases.createDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug || ID.unique(),
        {
          title,
          content,
          featuredImage,
          status,
          userid,
        }
      );
    } catch (error) {
      console.error("Appwrite service :: createPost :: error", error);
      return null;
    }
  }

  async updatePost(slug, { title, content, featuredImage, status }) {
    try {
      return await this.databases.updateDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug,
        {
          title,
          content,
          featuredImage,
          status,
        }
      );
    } catch (error) {
      console.error("Appwrite service :: updatePost :: error", error);
      return null;
    }
  }

  async deletePost(slug) {
    try {
      await this.databases.deleteDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug
      );
      return true;
    } catch (error) {
      console.error("Appwrite service :: deletePost :: error", error);
      return false;
    }
  }

  async getPost(slug) {
    try {
      return await this.databases.getDocument(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        slug
      );
    } catch (error) {
      console.error("Appwrite service :: getPost :: error", error);
      return null;
    }
  }

  async getPosts(queries) {
    try {
      const safeQueries = Array.isArray(queries) && queries.length > 0
        ? queries
        : [Query.equal("status", "active")];

      return await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId,
        safeQueries,
      );
    } catch (error) {
      console.error("Appwrite service :: getPosts :: error", error);
      return null;
    }
  }

  /**
   * Upload a file to Appwrite Storage.
   * @param {File} file - The file object to upload.
   * @param {string} [userId] - (Optional) userId to assign permissions to the uploaded file.
   * @returns {Promise<Object|null>}
   */
  async uploadFile(file, userId = null) {
    try {
      // Prepare permissions: public read, write permission only to owner user if userId provided
      const permissions = userId
        ? [
            Permission.read(Role.any()), // anyone can read
            Permission.write(Role.user(userId)), // only the user can write/delete
          ]
        : [Permission.read(Role.any())]; // fallback: public read only

      return await this.bucket.createFile(
        conf.appwriteBucketId,
        ID.unique(),
        file,
        permissions
      );
    } catch (error) {
      console.error("Appwrite service :: uploadFile :: error", error);
      return null;
    }
  }

  async deleteFile(fileId) {
    try {
      await this.bucket.deleteFile(conf.appwriteBucketId, fileId);
      return true;
    } catch (error) {
      console.error("Appwrite service :: deleteFile :: error", error);
      return false;
    }
  }

  getFilePreview(fileId) {
    if (!fileId || typeof fileId !== 'string') return null;

    return `${conf.appwriteUrl}/storage/buckets/${conf.appwriteBucketId}/files/${fileId}/preview?project=${conf.appwriteProjectId}`;
  }
}

const service = new Service();
export default service;
