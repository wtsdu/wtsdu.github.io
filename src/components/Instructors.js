import React, { useState } from 'react';
import './Instructors.css';

const instructors = [
    {
        name: 'Master Nicholas Houghton 6th Dan',
        picture: '/images/nic.jpeg',
        bio: [
            'President - Worldwide Tang Soo (Soo Bahk) Do Union(WTSDU)',
            '',
            'Master Nicholas Houghton, 6th Dan, is a seasoned martial artist with over 35 years of experience in Tang Soo Do, having begun his training in 1989. He is the President and founder of the Worldwide Tang Soo (Soo Bahk) Do Union (WTSDU), an organisation established to preserve and grow the traditional values and techniques of Tang Soo (Soo Bahk) Do throughout the UK and internationally.',
            '',
            'A former student of the late Grandmaster Kang Uk Lee, Master Houghton also trained under Master P.V.M. Chin, President of the International Tang Soo Do Federation (ITSDF), before recently stepping away from the organisation to establish the WTSDU. With this distinguished lineage and decades of research, Master Houghton has developed an exciting, fuller syllabus that remains rooted in tradition while evolving to meet the needs of modern practitioners.',
            '',
            'Through the WTSDU, Master Houghton is dedicated to uniting martial artists across the globe under a shared commitment to technical excellence, discipline, and the enduring spirit of Tang Soo (Soo Bahk) Do.',
        ],
    },
    {
        name: "Master Chris Ward 4th Dan",
        picture: '/images/chris.jpeg',
        bio: [
            'Began training in Tang Soo Do in 1990 and was awarded his 1st dan in 1998, under Grandmaster Kang Uk Lee.',
            '',
            'Sa Bom Nim Ward has been teaching in the Oxford area since 2023 and is England\'s senior instructor for the WTSDU. National champion from 2016 to 2024 and international competition gold and silver medallist in the 2025 ITSDF World Championship.',
        ],
    },
    {
        name: "Rhiannon O'Neil 3rd Dan",
        picture: '/images/rhix.jpeg',
        bio: [
            'Assistant Instructor for Tiny Tigers, Dragons and Mixed session.',
            '',
            'Rhix started Tang Soo Do in 2007 at the age of 12, taking part in world championships in Malaysia (2015), UK (2018), and competing again in the UK (2025).'
        ],
    },
    {
        name: 'David Shaw 3rd Dan',
        picture: '/images/david.jpeg',
        bio: [
            'Assistant in the mixed sessions.',
            '',
            'David has taken part in the United Kingdom world championships in 2018, winning second place.'
        ],
    },
    {
        name: 'Tom Jenkins-Welch 3rd Dan',
        picture: '/images/tom.jpeg',
        bio: [
            'Dragons instructor and assistant in mixed sessions.',
            '',
            'Tom represented the United Kingdom in the 2025 ITSDF World Championships.'
        ],
    },
    {
        name: 'Graham Keable 3rd Dan',
        picture: '/images/graham.jpeg',
        bio: [
            'Graham began martial arts training in 1990, earning his 2nd Dan black belt in 1998. A dedicated competitor, he represented the UK in three international tournaments and became a two-time world champion.',
            '',
            'After retiring in 2003, he returned to training in 2021, with a wish to continue to train and improve whilst hoping to inspire others with skill, discipline, commitment and a traditional approach to training.',
        ],
    },
    {
        name: 'Emma Mudie 2nd Dan',
        picture: '/images/emma.jpeg',
        bio: [
            'Instructor Bio – Emma Mudie, 2nd Dan. With years of experience teaching children, youth, and adults of all abilities, she brings a caring and inclusive approach to every class.',
            '',
            'A retired police officer  of 30 years service and experienced educator, Emma understands how confidence, awareness, and practical self-defence skills can empower people to feel safe and capable in their daily lives. Her Ladies-Only Self Defence classes provide a respectful and supportive space where women can learn effective techniques grounded in both traditional martial arts and real-world experience.',
            '',
            'Based in Wales, Emma aims to begin offering remote instruction and in-person seminars, sharing her passion for Tang Soo Do and self-defence with new communities.',
            '',
            'With over two decades of experience delivering safety and wellbeing education in schools and communities, Emma holds both a Postgraduate Diploma in Education and a Master’s degree in Education. Her teaching philosophy blends the discipline of Tang Soo Do with values of respect, courage, and personal growth — helping every student build strength, confidence, and resilience in body and mind',
        ],
    },
    {
        name: 'Stuart Dimond 3rd Dan',
        picture: '/images/stuart.png',
        bio: [
            'Started Training with Master Houghton in 1991. Took a short sabbatical in 1994, resumed training in 2016. Have a particular love for Hyungs, the history and finding applications for the movements.',
            '',
            'Outside from Tang Soo Do, I\'m a bit of a fantasy geek and love a good ARPG',
        ],
    },
];

const Instructors = () => {
    const [selectedInstructor, setSelectedInstructor] = useState(null);

    return (
        <div className="sectionPage">
            <h2 className="page-title">Our Instructors</h2>
            <div className="instructor-grid">
                {instructors.map((instructor, index) => (
                    <div
                        key={index}
                        className="instructor-card"
                        onClick={() => setSelectedInstructor(instructor)}
                    >
                        <img src={instructor.picture} alt={instructor.name} />
                        <h3>{instructor.name}</h3>
                    </div>
                ))}
            </div>

            {selectedInstructor && (
                <div className="lightbox-overlay" onClick={() => setSelectedInstructor(null)}>
                    <div
                        className="lightbox-content"
                        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
                    >
                        <button className="lightbox-close" onClick={() => setSelectedInstructor(null)}>
                            &times;
                        </button>
                        <img
                            src={selectedInstructor.picture}
                            alt={selectedInstructor.name}
                            className="lightbox-image"
                        />
                        <div className="lightbox-bio">
                            {selectedInstructor.bio.map((paragraph, idx) => (
                                <p key={idx}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Instructors;