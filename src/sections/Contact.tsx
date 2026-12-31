import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import '../styles/contact.css';

const DEPARTMENTS = [
    'Sécurité',
    'Accueil',
    'Finance',
    'Protocole',
    'Restauration',
    'Logistique',
    'Choristes',
    'Instrumentistes',
];

const INITIAL_VOLUNTEER_STATE = {
    fullName: '',
    gender: '',
    birthDate: '',
    whatsappPhone: '',
    email: '',
    residence: '',
    firstDepartment: '',
    secondDepartment: '',
    departmentReason: '',
    hasVolunteered: '',
    volunteerDetails: '',
    skills: '',
    availableMeetings: '',
    availableConcertDay: '',
    church: '',
    commitment: false,
};

export default function Contact() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');

    const [volunteer, setVolunteer] = useState(INITIAL_VOLUNTEER_STATE);
    const [volunteerSubmitted, setVolunteerSubmitted] = useState(false);

    const phoneNumber = "23674615221"; // Numéro WhatsApp YESPHIRE

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const text = 
`*Nouveau message depuis le site YESPHIRE* 🌿

👤 *Nom :* ${name}
📧 *Email :* ${email}
📌 *Objet :* ${subject}

💬 *Message :*
${message}`;

        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
        
        window.open(whatsappUrl, '_blank');

        // Réinitialisation des champs après l'envoi
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
    };

    const handleVolunteerChange = (
        field: keyof typeof INITIAL_VOLUNTEER_STATE,
        value: string | boolean
    ) => {
        setVolunteer((prev) => ({
            ...prev,
            [field]: value,
            ...(field === 'hasVolunteered' && value === 'Non' ? { volunteerDetails: '' } : {}),
        }));
    };

    const handleVolunteerSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const text =
`*Nouvelle candidature Bénévole - YESPHIRE* 🌿

*1. Informations personnelles*
👤 *Nom complet :* ${volunteer.fullName}
⚧ *Sexe :* ${volunteer.gender}
🎂 *Date de naissance :* ${volunteer.birthDate}
📱 *Téléphone WhatsApp :* ${volunteer.whatsappPhone}
📧 *Adresse e-mail :* ${volunteer.email}
📍 *Quartier / Ville de résidence :* ${volunteer.residence}

*2. Choix du département*
✅ *1er choix :* ${volunteer.firstDepartment}
🔹 *2e choix :* ${volunteer.secondDepartment || 'Aucun'}
💬 *Motivation :* ${volunteer.departmentReason}

*3. Expérience et compétences*
🤝 *Déjà été bénévole :* ${volunteer.hasVolunteered}
📝 *Précisions (où / rôle) :* ${volunteer.hasVolunteered === 'Oui' ? volunteer.volunteerDetails : 'N/A'}
⭐ *Compétences particulières :* ${volunteer.skills || 'Aucune précisée'}

*4. Disponibilité*
📅 *Réunions de préparation :* ${volunteer.availableMeetings}
🎵 *Toute la journée du concert :* ${volunteer.availableConcertDay}
⛪ *Église / Communauté :* ${volunteer.church || 'Non précisée'}

*5. Engagement*
☑️ Je m'engage à respecter les consignes de YESHPIRE, à être ponctuel et à participer aux briefings de préparation.`;

        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
        window.open(whatsappUrl, '_blank');

        setVolunteer(INITIAL_VOLUNTEER_STATE);
        setVolunteerSubmitted(true);
    };

    return (
        <section className="contact-section" id="contact">
            <div className="contact-header">
                <p>Contactez-nous</p>
                <h3>Écrivez-nous pour toute question ou partenariat</h3>
            </div>

            <div className="contact-container">
                <div className="contact-info">
                    <h4>Restons connectés</h4>
                    <p>
                        Notre équipe est à votre écoute pour échanger sur nos actions,
                        nos projets ou les opportunités de collaboration.
                    </p>

                    <div className="contact-item">
                        <Phone />
                        <div>
                            <span>Téléphone / WhatsApp</span>
                            <b><a href="https://wa.me/23674615221" target="_blank" rel="noreferrer">+236 74 61 52 21</a></b>
                        </div>
                    </div>

                    <div className="contact-item">
                        <Mail />
                        <div>
                            <span>Email</span>
                            <b><a href="mailto:yesphire@gmail.com">yesphire@gmail.com</a></b>
                        </div>
                    </div>

                    <div className="contact-item">
                        <MapPin />
                        <div>
                            <span>Localisation</span>
                            <b>Bangui, République centrafricaine</b>
                        </div>
                    </div>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <input 
                        type="text" 
                        placeholder="Votre nom complet" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required 
                    />
                    <input 
                        type="email" 
                        placeholder="Votre adresse email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required 
                    />
                    <input 
                        type="text" 
                        placeholder="Objet du message" 
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        required 
                    />
                    <textarea 
                        placeholder="Votre message..." 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                    ></textarea>
                    <button type="submit" className="contact-btn">
                        <Send size={16} style={{ display: 'inline', marginRight: '8px' }} />
                        Envoyer via WhatsApp
                    </button>
                </form>
            </div>

            <div className="volunteer-container">
                <div className="volunteer-header">
                    <p>Devenir bénévole</p>
                    <h4>Formulaire d'inscription des bénévoles</h4>
                </div>

                <form className="contact-form volunteer-form" onSubmit={handleVolunteerSubmit}>
                    <fieldset className="form-group-block">
                        <legend>1. Informations personnelles</legend>
                        <div className="form-grid">
                            <label className="field-label">
                                <span>Nom complet *</span>
                                <input
                                    type="text"
                                    placeholder="Votre nom complet"
                                    value={volunteer.fullName}
                                    onChange={(e) => handleVolunteerChange('fullName', e.target.value)}
                                    required
                                />
                            </label>
                            <label className="field-label">
                                <span>Sexe *</span>
                                <select
                                    value={volunteer.gender}
                                    onChange={(e) => handleVolunteerChange('gender', e.target.value)}
                                    required
                                >
                                    <option value="">Sélectionner...</option>
                                    <option value="Homme">Homme</option>
                                    <option value="Femme">Femme</option>
                                </select>
                            </label>
                            <label className="field-label">
                                <span>Date de naissance *</span>
                                <input
                                    type="date"
                                    value={volunteer.birthDate}
                                    onChange={(e) => handleVolunteerChange('birthDate', e.target.value)}
                                    required
                                />
                            </label>
                            <label className="field-label">
                                <span>Téléphone WhatsApp *</span>
                                <input
                                    type="tel"
                                    placeholder="+236 ..."
                                    value={volunteer.whatsappPhone}
                                    onChange={(e) => handleVolunteerChange('whatsappPhone', e.target.value)}
                                    required
                                />
                            </label>
                            <label className="field-label">
                                <span>Adresse e-mail *</span>
                                <input
                                    type="email"
                                    placeholder="exemple@email.com"
                                    value={volunteer.email}
                                    onChange={(e) => handleVolunteerChange('email', e.target.value)}
                                    required
                                />
                            </label>
                            <label className="field-label">
                                <span>Quartier / Ville de résidence *</span>
                                <input
                                    type="text"
                                    placeholder="Ex: Bimbo, Bangui"
                                    value={volunteer.residence}
                                    onChange={(e) => handleVolunteerChange('residence', e.target.value)}
                                    required
                                />
                            </label>
                        </div>
                    </fieldset>

                    <fieldset className="form-group-block">
                        <legend>2. Choix du département</legend>
                        <div className="form-grid">
                            <label className="field-label">
                                <span>Département souhaité - 1er choix (obligatoire) *</span>
                                <select
                                    value={volunteer.firstDepartment}
                                    onChange={(e) => handleVolunteerChange('firstDepartment', e.target.value)}
                                    required
                                >
                                    <option value="">Choisir un département...</option>
                                    {DEPARTMENTS.map((dept) => (
                                        <option key={dept} value={dept}>{dept}</option>
                                    ))}
                                </select>
                            </label>
                            <label className="field-label">
                                <span>Département souhaité - 2e choix (facultatif)</span>
                                <select
                                    value={volunteer.secondDepartment}
                                    onChange={(e) => handleVolunteerChange('secondDepartment', e.target.value)}
                                >
                                    <option value="">Aucun (facultatif)</option>
                                    {DEPARTMENTS.map((dept) => (
                                        <option key={dept} value={dept}>{dept}</option>
                                    ))}
                                </select>
                            </label>
                        </div>
                        <label className="field-label">
                            <span>Pourquoi as-tu choisi ce(eux) département(s) ? *</span>
                            <textarea
                                placeholder="Expliquez brièvement votre motivation..."
                                value={volunteer.departmentReason}
                                onChange={(e) => handleVolunteerChange('departmentReason', e.target.value)}
                                required
                            ></textarea>
                        </label>
                    </fieldset>

                    <fieldset className="form-group-block">
                        <legend>3. Expérience et compétences</legend>
                        <div className="field-label">
                            <span>As-tu déjà été bénévole dans un événement ? *</span>
                            <div className="radio-group">
                                <label className="radio-option">
                                    <input
                                        type="radio"
                                        name="hasVolunteered"
                                        value="Oui"
                                        checked={volunteer.hasVolunteered === 'Oui'}
                                        onChange={(e) => handleVolunteerChange('hasVolunteered', e.target.value)}
                                        required
                                    />
                                    <span>Oui</span>
                                </label>
                                <label className="radio-option">
                                    <input
                                        type="radio"
                                        name="hasVolunteered"
                                        value="Non"
                                        checked={volunteer.hasVolunteered === 'Non'}
                                        onChange={(e) => handleVolunteerChange('hasVolunteered', e.target.value)}
                                        required
                                    />
                                    <span>Non</span>
                                </label>
                            </div>
                        </div>

                        {volunteer.hasVolunteered === 'Oui' && (
                            <label className="field-label">
                                <span>Si oui, précise où et dans quel rôle *</span>
                                <textarea
                                    placeholder="Précisez l'événement, le lieu et votre rôle..."
                                    value={volunteer.volunteerDetails}
                                    onChange={(e) => handleVolunteerChange('volunteerDetails', e.target.value)}
                                    required
                                ></textarea>
                            </label>
                        )}

                        <label className="field-label">
                            <span>Tes compétences particulières</span>
                            <textarea
                                placeholder="Ex: gestion d'équipe, secourisme, musique, logistique..."
                                value={volunteer.skills}
                                onChange={(e) => handleVolunteerChange('skills', e.target.value)}
                            ></textarea>
                        </label>
                    </fieldset>

                    <fieldset className="form-group-block">
                        <legend>4. Disponibilité</legend>
                        <div className="form-grid">
                            <div className="field-label">
                                <span>Es-tu disponible pour les réunions de préparation ? *</span>
                                <div className="radio-group">
                                    <label className="radio-option">
                                        <input
                                            type="radio"
                                            name="availableMeetings"
                                            value="Oui"
                                            checked={volunteer.availableMeetings === 'Oui'}
                                            onChange={(e) => handleVolunteerChange('availableMeetings', e.target.value)}
                                            required
                                        />
                                        <span>Oui</span>
                                    </label>
                                    <label className="radio-option">
                                        <input
                                            type="radio"
                                            name="availableMeetings"
                                            value="Non"
                                            checked={volunteer.availableMeetings === 'Non'}
                                            onChange={(e) => handleVolunteerChange('availableMeetings', e.target.value)}
                                            required
                                        />
                                        <span>Non</span>
                                    </label>
                                </div>
                            </div>

                            <div className="field-label">
                                <span>Es-tu disponible toute la journée du concert ? *</span>
                                <div className="radio-group">
                                    <label className="radio-option">
                                        <input
                                            type="radio"
                                            name="availableConcertDay"
                                            value="Oui"
                                            checked={volunteer.availableConcertDay === 'Oui'}
                                            onChange={(e) => handleVolunteerChange('availableConcertDay', e.target.value)}
                                            required
                                        />
                                        <span>Oui</span>
                                    </label>
                                    <label className="radio-option">
                                        <input
                                            type="radio"
                                            name="availableConcertDay"
                                            value="Non"
                                            checked={volunteer.availableConcertDay === 'Non'}
                                            onChange={(e) => handleVolunteerChange('availableConcertDay', e.target.value)}
                                            required
                                        />
                                        <span>Non</span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        <label className="field-label">
                            <span>Église / Communauté d'appartenance</span>
                            <input
                                type="text"
                                placeholder="Nom de votre église ou communauté"
                                value={volunteer.church}
                                onChange={(e) => handleVolunteerChange('church', e.target.value)}
                            />
                        </label>
                    </fieldset>

                    <fieldset className="form-group-block">
                        <legend>5. Engagement</legend>
                        <label className="checkbox-option">
                            <input
                                type="checkbox"
                                checked={volunteer.commitment}
                                onChange={(e) => handleVolunteerChange('commitment', e.target.checked)}
                                required
                            />
                            <span>
                                Je m'engage à respecter les consignes de YESHPIRE, à être ponctuel et à participer aux briefings de préparation. *
                            </span>
                        </label>
                    </fieldset>

                    {volunteerSubmitted && (
                        <div className="form-notification" role="status">
                            <CheckCircle2 size={20} />
                            <span>votre formulaire a été envoyé. Yesphire vous contactera via whatsapp</span>
                        </div>
                    )}

                    <button type="submit" className="contact-btn">
                        <Send size={16} style={{ display: 'inline', marginRight: '8px' }} />
                        Envoyer la candidature via WhatsApp
                    </button>
                </form>
            </div>
        </section>
    );
}
