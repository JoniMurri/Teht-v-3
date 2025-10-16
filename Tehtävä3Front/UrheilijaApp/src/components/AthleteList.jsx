import { useState, useContext } from "react";
import { useAthletes } from "../hooks/useAthletes";
import AddAthleteForm from "./AddAthleteForm";
import { AthleteContext } from "../context/AthleteContext";

const AthleteList = () => {
  const [formVisible, setFormVisible] = useState(true);
  const { athletes, loading, error } = useAthletes();
  const [editingAthlete, setEditingAthlete] = useState(null);
  const { deleteAthlete } = useContext(AthleteContext);
  const [isDeleting, setIsDeleting] = useState(false);

  const toggleForm = () => {
    setFormVisible(!formVisible);
    if (formVisible) setEditingAthlete(null); // jos suljetaan, tyhjennä
  };
  const handleDelete = async (id) => {
    if (!window.confirm("Oletko varma että haluat poistaa urheilijan?")) {
      return;
    }

    setIsDeleting(true);
    try {
      await deleteAthlete(id);
      alert("Urheilija poistettu onnistuneesti!");
    } catch (err) {
      console.error("Virhe poistamisessa:", err);
      alert("Virhe urheilijan poistamisessa!");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEdit = (athlete) => {
    setEditingAthlete(athlete);
    setFormVisible(true);
  };

  //const handleAdd = () => {};

  if (loading) return <p>Ladataan urheilijoita...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (athletes.length === 0) return <p>Ei urheilijoita</p>;

  return (
    <div className="min-h-screen bg-gradient-to-r from-black to-white">
      {/* Navigation Bar */}
      <nav className="bg-gray-800 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Urheilijahallinta</h1>
          <button
            onClick={() => {
              toggleForm();
            }}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition"
          >
            + Lisää Urheilija
          </button>
        </div>
      </nav>
      {formVisible && (
        <AddAthleteForm
          editingAthlete={editingAthlete}
          onClose={() => {
            setFormVisible(false);
            setEditingAthlete(null); // tyhjennä muokkauksen tila
          }}
        />
      )}
      {/* Athlete List */}
      <div className="container mx-auto space-y-4 p-4">
        {athletes.length === 0 ? (
          <p className="text-center text-gray-600 mt-8">Ei urheilijoita</p>
        ) : (
          athletes.map((athlete) => (
            <div
              key={athlete.id}
              className="border rounded-lg p-4 shadow-lg bg-white flex gap-4 items-start"
            >
              {athlete.imageUrl && (
                <img
                  src={athlete.imageUrl}
                  alt={athlete.nickName || athlete.firstName}
                  className="w-24 h-24 object-cover rounded-full"
                />
              )}
              <div className="flex-1">
                <h2 className="text-lg font-bold">
                  {athlete.firstName} {athlete.lastName}{" "}
                  {athlete.nickName && `(${athlete.nickName})`}
                </h2>
                <p>
                  Syntymäaika:{" "}
                  {new Date(athlete.birthDate).toLocaleDateString("fi-FI")}
                </p>
                <p>Paino: {athlete.weight} kg</p>
                <p>Laji: {athlete.sport}</p>
                {athlete.achievements && (
                  <p className="mt-2 text-sm text-gray-600">
                    Saavutukset: {athlete.achievements}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(athlete)}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition"
                >
                  Muokkaa
                </button>
                <button
                  onClick={() => handleDelete(athlete.id)}
                  disabled={isDeleting}
                  className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition"
                >
                  Poista
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AthleteList;
