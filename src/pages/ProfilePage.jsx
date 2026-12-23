import { Building2, Camera, Mail, Phone, Save, ShieldCheck, UserRound } from 'lucide-react';
import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import Toast from '../components/Toast';
import { getProfile, updateProfile } from '../services/eventService';

const empty = { name: '', role: '', email: '', phone: '', department: '', bio: '' };

export default function ProfilePage() {
  const [profile, setProfile] = useState(empty);
  const [status, setStatus] = useState('loading');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    getProfile().then((value) => {
      setProfile(value);
      setStatus('idle');
    });
  }, []);

  const save = async (event) => {
    event.preventDefault();
    setStatus('loading');
    await updateProfile(profile);
    setStatus('idle');
    setToast({ title: 'Profile updated', message: 'Your administrator profile was saved locally.', tone: 'success' });
  };

  return (
    <div className="page">
      <Toast toast={toast} onClose={() => setToast(null)} />
      <PageHeader eyebrow="Account settings" title="Profile" description="Manage the administrator information displayed across CampusConnect." />
      <div className="profile-layout">
        <aside className="panel profile-card">
          <div className="profile-avatar">RD<button type="button" aria-label="Change profile image"><Camera size={16} /></button></div>
          <h2>{profile.name || 'Ravindu Dolawatta'}</h2>
          <p>{profile.role}</p>
          <span className="badge badge--success"><ShieldCheck size={14} /> Active administrator</span>
          <div className="profile-card__details">
            <span><Mail size={17} /> {profile.email}</span>
            <span><Phone size={17} /> {profile.phone}</span>
            <span><Building2 size={17} /> {profile.department}</span>
          </div>
        </aside>
        <form className="panel profile-form" onSubmit={save}>
          <div className="panel__header"><div><p className="panel__eyebrow">Personal information</p><h2>Profile details</h2></div></div>
          <div className="form-grid form-grid--two">
            <label className="field"><span>Full name</span><div className="input-with-icon"><UserRound size={17} /><input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></div></label>
            <label className="field"><span>Role</span><input value={profile.role} onChange={(e) => setProfile({ ...profile, role: e.target.value })} /></label>
            <label className="field"><span>Email address</span><div className="input-with-icon"><Mail size={17} /><input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} /></div></label>
            <label className="field"><span>Phone number</span><div className="input-with-icon"><Phone size={17} /><input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></div></label>
            <label className="field field--wide"><span>Department</span><div className="input-with-icon"><Building2 size={17} /><input value={profile.department} onChange={(e) => setProfile({ ...profile, department: e.target.value })} /></div></label>
            <label className="field field--wide"><span>Professional summary</span><textarea rows="5" value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} /></label>
          </div>
          <div className="form-actions"><button className="button button--primary" type="submit" disabled={status === 'loading'}><Save size={18} /> {status === 'loading' ? 'Saving…' : 'Save profile'}</button></div>
        </form>
      </div>
    </div>
  );
}
