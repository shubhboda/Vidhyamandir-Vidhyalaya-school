import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit, 
  startAfter, 
  onSnapshot,
  DocumentData,
  QueryConstraint,
  getDocFromServer
} from 'firebase/firestore';
import { db, auth } from '../firebase';
import { 
  Student, 
  Teacher, 
  Class, 
  Parent, 
  AttendanceRecord, 
  InOutLog, 
  FeeRecord, 
  MarkRecord, 
  Notification 
} from '../types';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Generic CRUD operations
export const dbService = {
  async get<T>(collectionName: string, id: string): Promise<T | null> {
    try {
      const docRef = doc(db, collectionName, id);
      const docSnap = await getDoc(docRef);
      return docSnap.exists() ? (docSnap.data() as T) : null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `${collectionName}/${id}`);
      return null;
    }
  },

  async list<T>(collectionName: string, constraints: QueryConstraint[] = []): Promise<T[]> {
    try {
      const q = query(collection(db, collectionName), ...constraints);
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as T));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, collectionName);
      return [];
    }
  },

  async create<T extends { id?: string }>(collectionName: string, data: T): Promise<string> {
    try {
      const docRef = data.id ? doc(db, collectionName, data.id) : doc(collection(db, collectionName));
      const id = docRef.id;
      await setDoc(docRef, { ...data, id });
      return id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, collectionName);
      return '';
    }
  },

  async update<T>(collectionName: string, id: string, data: Partial<T>): Promise<void> {
    try {
      const docRef = doc(db, collectionName, id);
      await updateDoc(docRef, data as DocumentData);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `${collectionName}/${id}`);
    }
  },

  async delete(collectionName: string, id: string): Promise<void> {
    try {
      const docRef = doc(db, collectionName, id);
      await deleteDoc(docRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `${collectionName}/${id}`);
    }
  },

  subscribe<T>(collectionName: string, constraints: QueryConstraint[], callback: (data: T[]) => void) {
    const q = query(collection(db, collectionName), ...constraints);
    return onSnapshot(q, (snapshot) => {
      callback(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as T)));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, collectionName);
    });
  },

  async testConnection() {
    try {
      await getDocFromServer(doc(db, 'test', 'connection'));
    } catch (error) {
      if (error instanceof Error && error.message.includes('the client is offline')) {
        console.error("Please check your Firebase configuration.");
      }
    }
  }
};

// Specialized services
export const studentService = {
  async getStudents(classId?: string, limitCount = 20) {
    const constraints: QueryConstraint[] = [orderBy('name'), limit(limitCount)];
    if (classId) constraints.push(where('classId', '==', classId));
    return dbService.list<Student>('students', constraints);
  },
  
  subscribeToInOutLogs(studentId: string, callback: (logs: InOutLog[]) => void) {
    return dbService.subscribe<InOutLog>('in_out_logs', [
      where('studentId', '==', studentId),
      orderBy('timeIn', 'desc'),
      limit(50)
    ], callback);
  }
};

export const attendanceService = {
  async markAttendance(studentId: string, status: 'Present' | 'Absent') {
    const date = new Date().toISOString().split('T')[0];
    return dbService.create<AttendanceRecord>('attendance', {
      id: `${studentId}_${date}`,
      studentId,
      date,
      status
    });
  }
};

export const feeService = {
  async getFeeSummary(studentId: string) {
    const records = await dbService.list<FeeRecord>('fees', [where('studentId', '==', studentId)]);
    return records[0] || null;
  }
};
