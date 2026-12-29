import { clientsData } from "../data/clientsData";

const STORAGE_KEY = "waflow_clients";

export const getClients = () => {
  try {
    const savedClients = localStorage.getItem(STORAGE_KEY);

    if (savedClients) {
      return JSON.parse(savedClients);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(clientsData));
    return clientsData;
  } catch (error) {
    console.error("Error loading clients:", error);
    return clientsData;
  }
};

export const saveClients = (clients) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
};
