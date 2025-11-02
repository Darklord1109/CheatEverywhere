import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface FileItem {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  uploadedAt: Date;
}

export interface TextNote {
  id: string;
  content: string;
  updatedAt: Date;
}

export interface Room {
  id: string;
  name: string;
  password: string;
  description?: string;
  expiry?: Date;
  createdAt: Date;
  files: FileItem[];
  notes: TextNote[];
}

interface RoomStore {
  rooms: Room[];
  currentRoom: Room | null;
  createRoom: (room: Omit<Room, 'id' | 'createdAt' | 'files' | 'notes'>) => Room;
  openRoom: (name: string, password: string) => Room | null;
  addFile: (roomId: string, file: Omit<FileItem, 'id' | 'uploadedAt'>) => void;
  removeFile: (roomId: string, fileId: string) => void;
  saveNote: (roomId: string, content: string) => void;
  updateRoom: (roomId: string, updates: Partial<Room>) => void;
  deleteRoom: (roomId: string) => void;
  setCurrentRoom: (room: Room | null) => void;
}

export const useRoomStore = create<RoomStore>()(
  persist(
    (set, get) => ({
      rooms: [],
      currentRoom: null,

      createRoom: (roomData) => {
        const newRoom: Room = {
          ...roomData,
          id: Math.random().toString(36).substring(2, 9),
          createdAt: new Date(),
          files: [],
          notes: [],
        };
        set((state) => ({ rooms: [...state.rooms, newRoom] }));
        return newRoom;
      },

      openRoom: (name, password) => {
        const room = get().rooms.find(
          (r) => r.name.toLowerCase() === name.toLowerCase() && r.password === password
        );
        if (room) {
          set({ currentRoom: room });
          return room;
        }
        return null;
      },

      addFile: (roomId, fileData) => {
        const newFile: FileItem = {
          ...fileData,
          id: Math.random().toString(36).substring(2, 9),
          uploadedAt: new Date(),
        };
        set((state) => ({
          rooms: state.rooms.map((room) =>
            room.id === roomId
              ? { ...room, files: [...room.files, newFile] }
              : room
          ),
          currentRoom:
            state.currentRoom?.id === roomId
              ? { ...state.currentRoom, files: [...state.currentRoom.files, newFile] }
              : state.currentRoom,
        }));
      },

      removeFile: (roomId, fileId) => {
        set((state) => ({
          rooms: state.rooms.map((room) =>
            room.id === roomId
              ? { ...room, files: room.files.filter((f) => f.id !== fileId) }
              : room
          ),
          currentRoom:
            state.currentRoom?.id === roomId
              ? {
                  ...state.currentRoom,
                  files: state.currentRoom.files.filter((f) => f.id !== fileId),
                }
              : state.currentRoom,
        }));
      },

      saveNote: (roomId, content) => {
        set((state) => ({
          rooms: state.rooms.map((room) =>
            room.id === roomId
              ? {
                  ...room,
                  notes: [{ id: '1', content, updatedAt: new Date() }],
                }
              : room
          ),
          currentRoom:
            state.currentRoom?.id === roomId
              ? {
                  ...state.currentRoom,
                  notes: [{ id: '1', content, updatedAt: new Date() }],
                }
              : state.currentRoom,
        }));
      },

      updateRoom: (roomId, updates) => {
        set((state) => ({
          rooms: state.rooms.map((room) =>
            room.id === roomId ? { ...room, ...updates } : room
          ),
          currentRoom:
            state.currentRoom?.id === roomId
              ? { ...state.currentRoom, ...updates }
              : state.currentRoom,
        }));
      },

      deleteRoom: (roomId) => {
        set((state) => ({
          rooms: state.rooms.filter((room) => room.id !== roomId),
          currentRoom: state.currentRoom?.id === roomId ? null : state.currentRoom,
        }));
      },

      setCurrentRoom: (room) => {
        set({ currentRoom: room });
      },
    }),
    {
      name: 'roomshare-storage',
    }
  )
);
