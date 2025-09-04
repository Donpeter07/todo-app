import { database } from "./appwrite";


const databaseService = {

    //List Documents
    async listDocuments(dbId, colId, queries = []) {
        try {
            const response = await database.listDocuments(dbId, colId,queries);
            return {data: response.documents || [], error:null};
        } catch (error) {
            console.error("Error Fetching documents:", error.message);
            return {error: error.message}

        }
    },

    // Create Document
    async createDocument (dbId, colId, data, id = null) {
        try {
            return database.createDocument(dbId, colId, id || undefined, data ) 
        } catch (error) {
            console.error("Error Creating documents:", error.message);
            return {
                error: error.message
            };
        }
    },

    //update document

    async updateDocument (dbid, colId, id , data) {
        try {
          return await database.updateDocument(dbid, colId, id , data)
        } catch (error) {
            console.error("Error Updating documents:", error.message);
            return {
                error: error.message
            };
        }
    },

    //Delete Document
    async deleteDocument (dbId, colId, id) {
        try {
            await database.deleteDocument(dbId, colId, id);
            return { success: true };
        } catch (error) {
            console.error("Error Deleting documents:", error.message);
            return {
                error: error.message
            };
        }
    }
}

export default databaseService;