export const generateCheckInCode = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };
  
  export const isSingleRoom = (roomNumber) => {
    const baseRoom = roomNumber.split('.')[0];
    const lastTwoDigits = baseRoom.slice(-2);
    return lastTwoDigits === '08' || lastTwoDigits === '15';
  };
  
  export const getBaseRoom = (roomNumber) => {
    return roomNumber.split('.')[0];
  };
  
  export const formatTime = (timestamp) => {
    if (!timestamp) return 'N/A';
    return timestamp.toDate().toLocaleString();
  };