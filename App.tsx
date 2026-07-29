import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ChatbotSection } from './components/ChatbotSection';
import { BillEstimatorSection } from './components/BillEstimatorSection';
import { MeterReadingGuide } from './components/MeterReadingGuide';
import { OfficesSection } from './components/OfficesSection';
import { CoreValuesSection } from './components/CoreValuesSection';
import { OutageReportModal } from './components/OutageReportModal';
import { MaintenanceSchedulerModal } from './components/MaintenanceSchedulerModal';
import { NotificationModal } from './components/NotificationModal';
import { Footer } from './components/Footer';

export default function App() {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isReportOutageOpen, setIsReportOutageOpen] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReportSubmitted = (ticket: any) => {
    console.log('Ticket logged:', ticket);
  };

  const handleAppointmentScheduled = (appt: any) => {
    console.log('Appointment scheduled:', appt);
  };

  return (
    <div className="min-h-screen bg-slate-50 bg-geometric-water text-slate-900 font-sans selection:bg-[#0678ff]/20 selection:text-[#0678ff]">
      
      {/* Navigation Bar */}
      <Navbar
        onOpenNotifications={() => setIsNotificationOpen(true)}
        onOpenReportOutage={() => setIsReportOutageOpen(true)}
        onOpenSchedule={() => setIsScheduleOpen(true)}
        onScrollToSection={scrollToSection}
        notificationCount={notificationCount}
      />

      {/* Main Content Area */}
      <main>
        {/* Hero Section */}
        <HeroSection
          onScrollToChat={() => scrollToSection('chat')}
          onOpenReportOutage={() => setIsReportOutageOpen(true)}
          onOpenSchedule={() => setIsScheduleOpen(true)}
          onScrollToEstimator={() => scrollToSection('estimator')}
        />

        {/* AI Assistant Chatbot Section */}
        <ChatbotSection
          onOpenReportOutage={() => setIsReportOutageOpen(true)}
          onOpenSchedule={() => setIsScheduleOpen(true)}
        />

        {/* Water Bill Estimator Section */}
        <BillEstimatorSection />

        {/* Meter Reading & Leak Diagnostic Guide */}
        <MeterReadingGuide />

        {/* Offices & Operating Hours Directory */}
        <OfficesSection />

        {/* Core Values, Mission & Economic Impact Section */}
        <CoreValuesSection />
      </main>

      {/* Footer */}
      <Footer
        onScrollToSection={scrollToSection}
        onOpenReportOutage={() => setIsReportOutageOpen(true)}
      />

      {/* Modals */}
      <NotificationModal
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        onOpenReportOutage={() => setIsReportOutageOpen(true)}
      />

      <OutageReportModal
        isOpen={isReportOutageOpen}
        onClose={() => setIsReportOutageOpen(false)}
        onReportSubmitted={handleReportSubmitted}
      />

      <MaintenanceSchedulerModal
        isOpen={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
        onAppointmentScheduled={handleAppointmentScheduled}
      />

    </div>
  );
}
