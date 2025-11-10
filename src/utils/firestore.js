import { appId } from '../config/firebase';

export const userProfilePath = (userId) => 
  `/artifacts/${appId}/users/${userId}/roles/profile`;

export const overnightRequestCollectionPath = () => 
  `/artifacts/${appId}/public/data/overnightRequests`;

export const dayVisitorLogCollectionPath = () => 
  `/artifacts/${appId}/public/data/dayVisitorLogs`;