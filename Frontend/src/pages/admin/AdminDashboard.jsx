import { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import AnalyticsCard from '../../components/admin/AnalyticsCard.jsx';
import QuickActions from '../../components/admin/QuickActions.jsx';
import RecentActivities from '../../components/admin/RecentActivities.jsx';
import Reveal from '../../components/admin/Reveal.jsx';
import RoleDistribution from '../../components/admin/RoleDistribution.jsx';
import StatCard from '../../components/admin/StatCard.jsx';
import WelcomeBanner from '../../components/admin/WelcomeBanner.jsx';
import { stats } from '../../data/admin.js';

export default function AdminDashboard() {
  const { settings } = useOutletContext().adminSettings;

  useEffect(() => {
    document.title = 'Admin Dashboard · Medicina Ludus';
  }, []);

  return (
    <div className="ad-dashboard">
      <div className="ad-row">
        <WelcomeBanner name={settings.name} />
        <div className="ad-stats">
          {stats.map((stat) => <StatCard key={stat.id} stat={stat} />)}
        </div>
      </div>
      <Reveal className="ad-row">
        <AnalyticsCard defaultRange={settings.chartRange} />
        <QuickActions />
      </Reveal>
      <Reveal className="ad-row">
        <RecentActivities />
        <RoleDistribution />
      </Reveal>
    </div>
  );
}
