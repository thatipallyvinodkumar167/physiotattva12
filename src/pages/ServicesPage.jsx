import React from 'react';
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Button,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    useTheme,
    Avatar,
    Stack,
    Divider,
    Paper,
} from '@mui/material';
import { motion } from 'framer-motion';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
import SportsKabaddiIcon from '@mui/icons-material/SportsKabaddi';
import ElderlyIcon from '@mui/icons-material/Elderly';
import BabyChangingStationIcon from '@mui/icons-material/BabyChangingStation';
import HealingIcon from '@mui/icons-material/Healing';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import StarIcon from '@mui/icons-material/Star';
import SecurityIcon from '@mui/icons-material/Security';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SentimentVerySatisfiedIcon from '@mui/icons-material/SentimentVerySatisfied';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
const servicesList = [
    {
        title: 'Musculoskeletal Physiotherapy',
        icon: <FitnessCenterIcon fontSize="large" />,
        desc: 'Relieve pain and restore function for back, neck, and joint conditions with personalized therapy.',
        details: [
            'Chronic back and neck pain management',
            'Joint mobilization techniques',
            'Posture correction programs',
            'Manual therapy sessions',
        ],
        image: 'https://images.unsplash.com/photo-1576091160550-217359f4ecf8?q=80&w=800&auto=format&fit=crop'
    },
    {
        title: 'Sports Rehabilitation',
        icon: <SportsKabaddiIcon fontSize="large" />,
        desc: 'Recover faster from sports injuries and optimize athletic performance with expert guidance.',
        details: [
            'Injury prevention programs',
            'ACL and ligament rehab',
            'Performance enhancement training',
            'Return-to-sport protocols',
        ],
        image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop'
    },
    {
        title: 'Post-Surgery Rehabilitation',
        icon: <HealingIcon fontSize="large" />,
        desc: 'Comprehensive care after orthopaedic surgeries for optimal healing and mobility.',
        details: [
            'Joint replacement rehab',
            'Spinal surgery recovery',
            'Fracture rehabilitation',
            'Scar tissue management',
        ],
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop'
    },
    {
        title: 'Neurological Physiotherapy',
        icon: <AccessibilityNewIcon fontSize="large" />,
        desc: 'Expert care for stroke, Parkinsons, and spinal cord injuries focused on independence.',
        details: [
            'Stroke recovery programs',
            'Balance and coordination training',
            'Gait retraining',
            'Functional mobility exercises',
        ],
        image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?q=80&w=800&auto=format&fit=crop'
    },
    {
        title: 'Geriatric Care',
        icon: <ElderlyIcon fontSize="large" />,
        desc: 'Improving mobility, strength, and quality of life for seniors in a compassionate environment.',
        details: [
            'Fall prevention programs',
            'Arthritis management',
            'Strength and flexibility training',
            'Home safety assessments',
        ],
        image: 'https://images.unsplash.com/photo-1587560699334-bea93391d17a?q=80&w=800&auto=format&fit=crop'
    },
    {
        title: 'Pediatric Physiotherapy',
        icon: <BabyChangingStationIcon fontSize="large" />,
        desc: 'Specialized care for children with developmental delays or injuries to help them thrive.',
        details: [
            'Developmental milestone support',
            'Cerebral palsy management',
            'Torticollis treatment',
            'Coordination and motor skill development',
        ],
        image: 'https://images.unsplash.com/photo-1588610738144-a96055c8831b?q=80&w=800&auto=format&fit=crop'
    },
];

const faqs = [
    {
        q: 'How long does a typical session last?',
        a: 'Most sessions last 45-60 minutes, depending on the complexity of the condition and the treatment plan.',
    },
    {
        q: 'Do I need a doctors referral?',
        a: 'No referral is needed. You can book directly with our specialists for an initial assessment.',
    },
    {
        q: 'Is physiotherapy covered by insurance?',
        a: 'Yes, most health insurance plans cover physiotherapy. We can assist you with the necessary documentation for claims.',
    },
    {
        q: 'How many sessions will I need?',
        a: 'This varies significantly by condition. After your first assessment, we will provide a personalized treatment plan.',
    },
];

const processSteps = [
    {
        title: 'Comprehensive Assessment',
        desc: 'We start with a thorough evaluation of your condition, medical history, and physical goals.',
        icon: <AssignmentIcon sx={{ fontSize: 32 }} />
    },
    {
        title: 'Personalized Plan',
        desc: 'Our experts design a tailored recovery roadmap using the latest clinical evidence and techniques.',
        icon: <FlashOnIcon sx={{ fontSize: 32 }} />
    },
    {
        title: 'Active Therapy',
        desc: 'Hands-on treatment and guided exercises to restore movement and reduce pain.',
        icon: <PlayArrowIcon sx={{ fontSize: 32 }} />
    },
    {
        title: 'Full Recovery',
        desc: 'Achieve your goals and learn self-management techniques to prevent future issues.',
        icon: <SentimentVerySatisfiedIcon sx={{ fontSize: 32 }} />
    }
];

const ServicesPage = () => {
    const theme = useTheme();

    return (
        <Box>
            {/* Hero Section */}
            <Box
                sx={{
                    position: 'relative',
                    height: '60vh',
                    minHeight: 400,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    overflow: 'hidden',
                    mt: 8
                }}
            >
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        backgroundImage: 'url("/images/bangalore-clinic.png")',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        zIndex: -1,
                        '&::after': {
                            content: '""',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            background: 'linear-gradient(rgba(0,91,140,0.85), rgba(0,91,140,0.7))',
                        }
                    }}
                />
                <Container maxWidth="md" sx={{ textAlign: 'center', position: 'relative' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <Typography variant="overline" sx={{ letterSpacing: 3, fontWeight: 700, mb: 2, display: 'block' }}>
                            WORLD-CLASS PHYSIOTHERAPY
                        </Typography>
                        <Typography variant="h1" sx={{ fontWeight: 900, mb: 3, fontSize: { xs: '3rem', md: '4.5rem' } }}>
                            Our Specialized <Typography component="span" variant="h1" sx={{ color: 'secondary.light', fontWeight: 900, fontSize: 'inherit' }}>Services</Typography>
                        </Typography>
                        <Typography variant="h6" sx={{ opacity: 0.9, fontWeight: 400, maxWidth: 700, mx: 'auto', lineHeight: 1.6 }}>
                            From chronic pain management to elite sports recovery, we provide personalized care to help you reclaim your active lifestyle.
                        </Typography>
                    </motion.div>
                </Container>
            </Box>

            {/* Why Choose Us */}
            <Box sx={{ py: 12, bgcolor: 'secondary.light' }}>
                <Container maxWidth="xl">
                    <Grid container spacing={4}>
                        {[
                            { title: 'Expert Team', desc: 'Highly qualified specialists with years of experience.', icon: <StarIcon color="primary" /> },
                            { title: 'Modern Facilities', desc: 'Equipped with the latest rehabilitation technology.', icon: <SecurityIcon color="primary" /> },
                            { title: 'Patient Centric', desc: 'Your health and goals are our top priority.', icon: <CheckCircleIcon color="primary" /> }
                        ].map((item, index) => (
                            <Grid item xs={12} md={4} key={index}>
                                <Stack direction="row" spacing={2} alignItems="center">
                                    <Avatar sx={{ bgcolor: 'white', color: 'primary.main', width: 56, height: 56, boxShadow: 2 }}>
                                        {item.icon}
                                    </Avatar>
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: 700 }}>{item.title}</Typography>
                                        <Typography variant="body2" color="text.secondary">{item.desc}</Typography>
                                    </Box>
                                </Stack>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* Services Cards */}
            <Box sx={{ py: 15, bgcolor: 'white' }}>
                <Container maxWidth="xl">
                    <Box sx={{ textAlign: 'center', mb: 10 }}>
                        <Typography variant="h2" sx={{ fontWeight: 800, mb: 3 }}>
                            Explore Our Treatments
                        </Typography>
                        <Box sx={{ width: 80, height: 4, bgcolor: 'primary.main', mx: 'auto', borderRadius: 2 }} />
                    </Box>

                    <Grid container spacing={4}>
                        {servicesList.map((service, index) => (
                            <Grid item xs={12} sm={6} md={4} key={index} sx={{ display: 'flex' }}>
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    style={{ display: 'flex', width: '100%' }}
                                >
                                    <Paper
                                        elevation={0}
                                        sx={{
                                            p: 4,
                                            width: '100%',
                                            borderRadius: 6,
                                            bgcolor: 'white',
                                            border: '1px solid',
                                            borderColor: 'rgba(0,0,0,0.05)',
                                            transition: 'all 0.3s ease',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            '&:hover': {
                                                transform: 'translateY(-10px)',
                                                boxShadow: '0 20px 40px rgba(0,0,0,0.04)',
                                                borderColor: 'primary.light',
                                                '& .explore-btn': { color: 'primary.main' }
                                            }
                                        }}
                                    >
                                        {/* Icon Container */}
                                        <Box
                                            sx={{
                                                width: 64,
                                                height: 64,
                                                borderRadius: 4,
                                                bgcolor: 'rgba(0, 91, 140, 0.05)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: 'primary.main',
                                                mb: 4
                                            }}
                                        >
                                            {service.icon}
                                        </Box>

                                        <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, color: 'text.primary', fontSize: '1.5rem' }}>
                                            {service.title}
                                        </Typography>

                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 4, lineHeight: 1.7, flexGrow: 1 }}>
                                            {service.desc}
                                        </Typography>

                                        <Box
                                            className="explore-btn"
                                            sx={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: 1,
                                                fontWeight: 800,
                                                color: 'text.primary',
                                                cursor: 'pointer',
                                                transition: 'all 0.3s ease',
                                                fontSize: '0.95rem'
                                            }}
                                        >
                                            Explore Details <ArrowForwardIcon sx={{ fontSize: 18 }} />
                                        </Box>
                                    </Paper>
                                </motion.div>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>

            {/* How It Works - Roadmap Style */}
            <Box sx={{ py: 15, bgcolor: '#f8fafc', overflow: 'hidden' }}>
                <Container maxWidth="lg">
                    <Box sx={{ textAlign: 'center', mb: 12 }}>
                        <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: 3, bgcolor: 'secondary.light', px: 2, py: 1, borderRadius: 2 }}>
                            OUR METHOD
                        </Typography>
                        <Typography variant="h2" sx={{ fontWeight: 900, mt: 3, mb: 2 }}>
                            The Road to Recovery
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 600, mx: 'auto' }}>
                            We follow a systematic, evidence-based approach to ensure you get back to your best self as quickly and safely as possible.
                        </Typography>
                    </Box>

                    <Stack
                        direction={{ xs: 'column', md: 'row' }}
                        spacing={4}
                        sx={{ position: 'relative', px: { xs: 2, md: 0 } }}
                    >
                        {processSteps.map((step, index) => (
                            <Box key={index} sx={{ flex: 1, position: 'relative', minWidth: 0 }}>
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    style={{ height: '100%' }}
                                >
                                    <Box sx={{ textAlign: 'center', position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column' }}>
                                        {/* Step Number Background */}
                                        <Typography
                                            variant="h1"
                                            sx={{
                                                position: 'absolute',
                                                top: -40,
                                                left: '50%',
                                                transform: 'translateX(-50%)',
                                                fontSize: '6rem',
                                                fontWeight: 900,
                                                color: 'primary.main',
                                                opacity: 0.05,
                                                zIndex: -1,
                                                userSelect: 'none'
                                            }}
                                        >
                                            0{index + 1}
                                        </Typography>

                                        {/* Icon Container */}
                                        <Box
                                            sx={{
                                                width: 100,
                                                height: 100,
                                                mx: 'auto',
                                                mb: 4,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                bgcolor: 'white',
                                                borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                                                color: 'primary.main',
                                                boxShadow: '0 20px 40px rgba(0,91,140,0.15)',
                                                border: '2px solid',
                                                borderColor: 'primary.light',
                                                transition: 'all 0.3s ease',
                                                position: 'relative',
                                                '&:hover': {
                                                    transform: 'rotate(10deg)',
                                                    borderRadius: '50%'
                                                },
                                                // Connector Line (Desktop)
                                                '&::after': index < 3 ? {
                                                    content: '""',
                                                    display: { xs: 'none', md: 'block' },
                                                    position: 'absolute',
                                                    right: -100,
                                                    top: '50%',
                                                    width: 100,
                                                    height: '2px',
                                                    borderTop: '2px dashed',
                                                    borderColor: 'primary.light',
                                                    opacity: 0.4,
                                                    zIndex: -1
                                                } : {}
                                            }}
                                        >
                                            {step.icon}
                                        </Box>

                                        {/* Content Card */}
                                        <Paper
                                            elevation={0}
                                            sx={{
                                                p: 3,
                                                borderRadius: 4,
                                                bgcolor: 'white',
                                                border: '1px solid',
                                                borderColor: 'divider',
                                                boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                                                flexGrow: 1,
                                                display: 'flex',
                                                flexDirection: 'column',
                                                justifyContent: 'center',
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    borderColor: 'primary.light',
                                                    boxShadow: '0 8px 30px rgba(0,109,119,0.05)'
                                                }
                                            }}
                                        >
                                            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, color: 'text.primary' }}>
                                                {step.title}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                                                {step.desc}
                                            </Typography>
                                        </Paper>
                                    </Box>
                                </motion.div>
                            </Box>
                        ))}
                    </Stack>
                </Container>
            </Box>

            {/* FAQ */}
            <Box sx={{ py: 15, bgcolor: 'white' }}>
                <Container maxWidth="md">
                    <Typography variant="h2" align="center" sx={{ fontWeight: 800, mb: 8 }}>
                        Common Questions
                    </Typography>

                    {faqs.map((faq, index) => (
                        <Accordion
                            key={index}
                            sx={{
                                mb: 2.5,
                                borderRadius: '16px !important',
                                '&:before': { display: 'none' },
                                boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                                border: '1px solid',
                                borderColor: 'divider',
                                overflow: 'hidden'
                            }}
                        >
                            <AccordionSummary expandIcon={<ExpandMoreIcon color="primary" />} sx={{ p: 3 }}>
                                <Typography sx={{ fontWeight: 700, fontSize: '1.1rem' }}>{faq.q}</Typography>
                            </AccordionSummary>
                            <AccordionDetails sx={{ p: 3, pt: 0 }}>
                                <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>{faq.a}</Typography>
                            </AccordionDetails>
                        </Accordion>
                    ))}
                </Container>
            </Box>

            {/* CTA */}
            <Box sx={{ py: 10, bgcolor: 'primary.main', color: 'white', textAlign: 'center' }}>
                <Container maxWidth="sm">
                    <Typography variant="h3" sx={{ fontWeight: 900, mb: 3 }}>
                        Restore Your Movement Today
                    </Typography>
                    <Typography variant="h6" sx={{ opacity: 0.9, mb: 5, fontWeight: 400 }}>
                        Professional assessment and evidence-based treatment plans for faster recovery.
                    </Typography>
                    <Button
                        variant="contained"
                        size="large"
                        sx={{
                            bgcolor: 'white',
                            color: 'primary.main',
                            px: 8,
                            py: 2,
                            borderRadius: 30,
                            fontWeight: 800,
                            fontSize: '1.1rem',
                            '&:hover': { bgcolor: '#f1f1f1', transform: 'scale(1.05)' },
                            transition: 'all 0.3s ease'
                        }}
                    >
                        Book Appointment Now
                    </Button>
                </Container>
            </Box>

        </Box>
    );
};

export default ServicesPage;
