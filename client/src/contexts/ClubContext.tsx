import React, { createContext, useContext, useReducer, ReactNode, useEffect } from "react";
import { Club } from "@/types";

interface ClubContextType {
  clubes: Club[];
  loading: boolean;
  addClub: (club: Omit<Club, "id">) => void;
  deleteClub: (id: string) => void;
  updateClub: (id: string, club: Partial<Club>) => void;
  getClubById: (id: string) => Club | undefined;
}

const ClubContext = createContext<ClubContextType | undefined>(undefined);

type ClubAction =
  | { type: "SET_CLUBES"; payload: Club[] }
  | { type: "ADD_CLUB"; payload: Club }
  | { type: "DELETE_CLUB"; payload: string }
  | { type: "UPDATE_CLUB"; payload: { id: string; club: Partial<Club> } }
  | { type: "SET_LOADING"; payload: boolean };

function clubReducer(state: Club[], action: ClubAction): Club[] {
  switch (action.type) {
    case "SET_CLUBES":
      return action.payload;
    case "ADD_CLUB":
      return [...state, action.payload];
    case "DELETE_CLUB":
      return state.filter((club) => club.id !== action.payload);
    case "UPDATE_CLUB":
      return state.map((club) =>
        club.id === action.payload.id
          ? { ...club, ...action.payload.club }
          : club
      );
    default:
      return state;
  }
}

export function ClubProvider({ children }: { children: ReactNode }) {
  const [clubes, dispatch] = useReducer(clubReducer, []);
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    const fetchClubes = async () => {
      try {
        const response = await fetch("/clubes.json");
        const data = await response.json();
        dispatch({ type: "SET_CLUBES", payload: data });
      } catch (error) {
        console.error("Erro ao carregar clubes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchClubes();
  }, []);

  const addClub = (club: Omit<Club, "id">) => {
    const newClub: Club = {
      ...club,
      id: `clb-${Date.now()}`,
    };
    dispatch({ type: "ADD_CLUB", payload: newClub });
  };

  const deleteClub = (id: string) => {
    dispatch({ type: "DELETE_CLUB", payload: id });
  };

  const updateClub = (id: string, club: Partial<Club>) => {
    dispatch({ type: "UPDATE_CLUB", payload: { id, club } });
  };

  const getClubById = (id: string) => {
    return clubes.find((club) => club.id === id);
  };

  return (
    <ClubContext.Provider
      value={{ clubes, loading, addClub, deleteClub, updateClub, getClubById }}
    >
      {children}
    </ClubContext.Provider>
  );
}

export function useClubs() {
  const context = useContext(ClubContext);
  if (!context) {
    throw new Error("useClubs deve ser usado dentro de ClubProvider");
  }
  return context;
}
