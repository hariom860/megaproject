import conf from "../../conf/conf";

import {Client ,Databases,Account ,ID,Storage} from "appwrite";
 
export class AuthService {
    client = new Client();
    account;
    storage;
    
    constructor() {
        this.client
        .setEndpoint("https://fra.cloud.appwrite.io/v1")
        .setProject('683562e00010f037043b')
       
        this.account = new Account(this.client);
        this.databases = new Databases(this.client);
        this.storage= new Storage(this.client);

    }
    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            if (userAccount) {
                return this.login({ email, password });
            } else {
            return userAccount;
            }
        } catch (error) {
            throw error;
        }
    }

    async login({email ,password}) {
        try {
          const session =await this.account.createEmailPasswordSession(email ,password);
          return session;
        }catch(error){
          console.log("Login Failed"+ (error.message || error));
            throw error ;
        }
    }

    async getCurrentUser(){
        try{
       return await this.account.get();
        }catch(error){
         //  throw error ;
            console.log("Appwrite service :: getCurrentUser :: error",error);
      
        }
        return null;
    
    }
     async Logout(){
        try {
          await this.account.deleteSession('current');
        }catch(error){
            console.log("Appwrite service :: logout :: error",error);
        }
     }
    //  databases = new Databases(this.client);

  async getPosts() {
    try {
      const posts = await this.databases.listDocuments(
        conf.appwriteDatabaseId,
        conf.appwriteCollectionId
      );
      return posts.documents;
    } catch (error) {
      console.error("Error getting posts", error);
      return [];
    }
  }      

    async uploadFile(file) {
    try {
      const uploadedFile = await this.storage.createFile(
        conf.appwriteBucketId,   
        ID.unique(),
        file
      );
      return uploadedFile;
    } catch (error) {
      console.error("Upload file error", error);
      throw error;
    }
  }
}



const authService = new AuthService();

export default authService;