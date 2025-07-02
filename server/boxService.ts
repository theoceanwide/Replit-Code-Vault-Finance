import BoxSDK from 'box-node-sdk';
import { Request } from 'express';

// Initialize Box SDK with developer token
const sdk = BoxSDK.getPreconfiguredInstance({
  clientID: process.env.BOX_CLIENT_ID!,
  clientSecret: process.env.BOX_CLIENT_SECRET!,
  developerToken: process.env.BOX_DEVELOPER_TOKEN!,
});

// Get the service account client
const client = sdk.getAppAuthClient('enterprise');

export interface BoxUploadResult {
  id: string;
  name: string;
  size: number;
  downloadUrl: string;
  sharedLink?: string;
}

export class BoxService {
  private rootFolderId = '0'; // Root folder

  async createUserFolder(userId: string): Promise<string> {
    try {
      const folderName = `user_${userId}_documents`;
      
      // Check if folder already exists
      const items = await client.folders.getItems(this.rootFolderId);
      const existingFolder = items.entries.find(
        (item: any) => item.type === 'folder' && item.name === folderName
      );

      if (existingFolder) {
        return existingFolder.id;
      }

      // Create new folder
      const folder = await client.folders.create(this.rootFolderId, folderName);
      return folder.id;
    } catch (error) {
      console.error('Error creating user folder:', error);
      throw new Error('Failed to create user folder');
    }
  }

  async uploadFile(
    userId: string,
    fileName: string,
    fileBuffer: Buffer,
    fileType: string = 'financial_document'
  ): Promise<BoxUploadResult> {
    try {
      // Create or get user folder
      const folderId = await this.createUserFolder(userId);
      
      // Create a subfolder for file type if it doesn't exist
      const typeFolderName = fileType.replace(/[^a-zA-Z0-9_-]/g, '_');
      const typeFolder = await this.createTypeFolder(folderId, typeFolderName);

      // Upload file
      const uploadedFile = await client.files.uploadFile(
        typeFolder,
        fileName,
        fileBuffer
      );

      // Create shared link for the file
      const sharedLink = await client.files.update(uploadedFile.entries[0].id, {
        shared_link: {
          access: 'company',
          permissions: {
            can_download: true,
            can_view: true
          }
        }
      });

      return {
        id: uploadedFile.entries[0].id,
        name: uploadedFile.entries[0].name,
        size: uploadedFile.entries[0].size,
        downloadUrl: sharedLink.shared_link?.download_url || '',
        sharedLink: sharedLink.shared_link?.url
      };
    } catch (error) {
      console.error('Error uploading file to Box:', error);
      throw new Error('Failed to upload file to Box');
    }
  }

  private async createTypeFolder(parentFolderId: string, typeName: string): Promise<string> {
    try {
      // Check if type folder already exists
      const items = await client.folders.getItems(parentFolderId);
      const existingFolder = items.entries.find(
        (item: any) => item.type === 'folder' && item.name === typeName
      );

      if (existingFolder) {
        return existingFolder.id;
      }

      // Create new type folder
      const folder = await client.folders.create(parentFolderId, typeName);
      return folder.id;
    } catch (error) {
      console.error('Error creating type folder:', error);
      // Return parent folder if type folder creation fails
      return parentFolderId;
    }
  }

  async getFileInfo(fileId: string) {
    try {
      return await client.files.get(fileId);
    } catch (error) {
      console.error('Error getting file info:', error);
      throw new Error('Failed to get file information');
    }
  }

  async deleteFile(fileId: string): Promise<void> {
    try {
      await client.files.delete(fileId);
    } catch (error) {
      console.error('Error deleting file:', error);
      throw new Error('Failed to delete file');
    }
  }

  async getUserFiles(userId: string): Promise<any[]> {
    try {
      const folderId = await this.createUserFolder(userId);
      const items = await client.folders.getItems(folderId, {
        fields: 'id,name,size,modified_at,shared_link'
      });
      
      // Get files from all subfolders
      const allFiles = [];
      
      for (const item of items.entries) {
        if (item.type === 'folder') {
          const subItems = await client.folders.getItems(item.id);
          allFiles.push(...subItems.entries.filter((subItem: any) => subItem.type === 'file'));
        } else if (item.type === 'file') {
          allFiles.push(item);
        }
      }
      
      return allFiles;
    } catch (error) {
      console.error('Error getting user files:', error);
      return [];
    }
  }
}

export const boxService = new BoxService();