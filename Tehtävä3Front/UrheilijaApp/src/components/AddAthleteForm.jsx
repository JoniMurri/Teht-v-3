import { useState, useContext, useEffect } from "react";
import { AthleteContext } from "../context/AthleteContext";

const AddAthleteForm = ({ onClose, editingAthlete }) => {
  const { addAthlete, updateAthlete, error } = useContext(AthleteContext);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    nick_name: "",
    birth_date: "",
    weight: "",
    image_url: "",
    sport: "",
    achievements: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  // Täytä lomake kun editoidaan
  useEffect(() => {
    if (editingAthlete) {
      setFormData({
        first_name: editingAthlete.first_name || editingAthlete.firstName || "",
        last_name: editingAthlete.last_name || editingAthlete.lastName || "",
        nick_name: editingAthlete.nick_name || editingAthlete.nickName || "",
        birth_date:
          editingAthlete.birth_date?.split("T")[0] ||
          editingAthlete.birthDate?.split("T")[0] ||
          "",
        weight: editingAthlete.weight || "",
        image_url: editingAthlete.image_url || editingAthlete.imageUrl || "",
        sport: editingAthlete.sport || "",
        achievements:
          editingAthlete.achievements || editingAthlete.achievements || "",
      });
    } else {
      setFormData({
        first_name: "",
        last_name: "",
        nick_name: "",
        birth_date: "",
        weight: "",
        image_url: "",
        sport: "",
        achievements: "",
      });
    }
  }, [editingAthlete]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (editingAthlete) {
        // ✅ Päivitä olemassa oleva
        await updateAthlete(editingAthlete.id, formData);
        alert("Urheilija päivitetty onnistuneesti!");
        onClose();
      } else {
        // ✅ Lisää uusi
        await addAthlete(formData);
        alert("Urheilija lisätty onnistuneesti!");
        onClose();
      }

      // Tyhjennä lomake
      setFormData({
        first_name: "",
        last_name: "",
        nick_name: "",
        birth_date: "",
        weight: "",
        image_url: "",
        sport: "",
        achievements: "",
      });

      // Sulkea modal
      if (onClose) {
        onClose();
      }
    } catch (err) {
      console.error("Virhe:", err);
      const errorMessage = error || err.message || "Tuntematon virhe";
      alert(`Virhe: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Lisää Uusi Urheilija
        </h2>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Etunimi *
              </label>
              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                placeholder="Esim. Matti"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Sukunimi *
              </label>
              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                placeholder="Esim. Meikäläinen"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Kutsumanimi
            </label>
            <input
              type="text"
              name="nick_name"
              value={formData.nick_name}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              placeholder="Esim. Make"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Syntymäaika *
              </label>
              <input
                type="date"
                name="birth_date"
                value={formData.birth_date}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Paino (kg)
              </label>
              <input
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                step="0.1"
                min="0"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                placeholder="Esim. 75.5"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Kuvan URL
            </label>
            <input
              type="url"
              name="image_url"
              value={formData.image_url}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              placeholder="https://example.com/kuva.jpg"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Laji *
            </label>
            <input
              type="text"
              name="sport"
              value={formData.sport}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              placeholder="Esim. Jalkapallo, Juoksu, Uinti"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Saavutukset
            </label>
            <textarea
              name="achievements"
              value={formData.achievements}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
              placeholder="Kerro urheilijan saavutuksista..."
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isLoading}
              className="flex-1 bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition shadow-lg hover:shadow-xl"
            >
              {isLoading
                ? editingAthlete
                  ? "Päivitetään..."
                  : "Tallentaa..."
                : editingAthlete
                ? "Päivitä Urheilija"
                : "Tallenna Urheilija"}
            </button>

            <button
              type="button"
              onClick={() => {
                setFormData({
                  first_name: "",
                  last_name: "",
                  nick_name: "",
                  birth_date: "",
                  weight: "",
                  image_url: "",
                  sport: "",
                  achievements: "",
                });
                if (onClose) onClose();
              }}
              disabled={isLoading}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition"
            >
              Tyhjennä
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddAthleteForm;
