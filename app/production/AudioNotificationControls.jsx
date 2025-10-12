import Icon from '@/components/AppIcon';
import { Button } from '@/components/ui/button';
import React, { useState } from 'react';

const AudioNotificationControls = () => {
  const [audioSettings, setAudioSettings] = useState({
    enabled: true,
    volume: 0.7,
    newOrderSound: 'chime',
    statusChangeSound: 'pop',
    overdueAlert: 'urgent'
  });

  const soundOptions = [
    { value: 'chime', label: 'Chime' },
    { value: 'bell', label: 'Bell' },
    { value: 'pop', label: 'Pop' },
    { value: 'ding', label: 'Ding' },
    { value: 'urgent', label: 'Urgent Alert' }
  ];

  const playTestSound = (soundType) => {
    // In a real app, this would play the actual sound
    console.log(`Playing test sound: ${soundType}`);
    
    // Create a simple beep for demonstration
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext?.createOscillator();
    const gainNode = audioContext?.createGain();
    
    oscillator?.connect(gainNode);
    gainNode?.connect(audioContext?.destination);
    
    oscillator.frequency.value = soundType === 'urgent' ? 800 : 400;
    oscillator.type = 'sine';
    
    gainNode?.gain?.setValueAtTime(audioSettings?.volume * 0.3, audioContext?.currentTime);
    gainNode?.gain?.exponentialRampToValueAtTime(0.01, audioContext?.currentTime + 0.3);
    
    oscillator?.start(audioContext?.currentTime);
    oscillator?.stop(audioContext?.currentTime + 0.3);
  };

  const handleSettingChange = (key, value) => {
    setAudioSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-subtle">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-foreground">Audio Notifications</h3>
        <button
          onClick={() => handleSettingChange('enabled', !audioSettings?.enabled)}
          className={`p-1 rounded transition-smooth ${
            audioSettings?.enabled 
              ? 'text-success hover:bg-success/10' :'text-muted-foreground hover:bg-muted'
          }`}
        >
          <Icon name={audioSettings?.enabled ? "Volume2" : "VolumeX"} size={16} />
        </button>
      </div>
      {audioSettings?.enabled && (
        <div className="space-y-4">
          {/* Volume Control */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-muted-foreground">Volume</label>
              <span className="text-xs text-foreground">{Math.round(audioSettings?.volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={audioSettings?.volume}
              onChange={(e) => handleSettingChange('volume', parseFloat(e?.target?.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
          </div>

          {/* Sound Settings */}
          <div className="space-y-3">
            {/* New Order Sound */}
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">
                New Order Alert
              </label>
              <div className="flex items-center space-x-2">
                <select
                  value={audioSettings?.newOrderSound}
                  onChange={(e) => handleSettingChange('newOrderSound', e?.target?.value)}
                  className="flex-1 px-2 py-1 text-xs bg-background border border-border rounded focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {soundOptions?.map(option => (
                    <option key={option?.value} value={option?.value}>
                      {option?.label}
                    </option>
                  ))}
                </select>
                <Button
                  variant="ghost"
                  size="xs"
                  iconName="Play"
                  onClick={() => playTestSound(audioSettings?.newOrderSound)}
                />
              </div>
            </div>

            {/* Status Change Sound */}
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">
                Status Change
              </label>
              <div className="flex items-center space-x-2">
                <select
                  value={audioSettings?.statusChangeSound}
                  onChange={(e) => handleSettingChange('statusChangeSound', e?.target?.value)}
                  className="flex-1 px-2 py-1 text-xs bg-background border border-border rounded focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {soundOptions?.map(option => (
                    <option key={option?.value} value={option?.value}>
                      {option?.label}
                    </option>
                  ))}
                </select>
                <Button
                  variant="ghost"
                  size="xs"
                  iconName="Play"
                  onClick={() => playTestSound(audioSettings?.statusChangeSound)}
                />
              </div>
            </div>

            {/* Overdue Alert */}
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">
                Overdue Alert
              </label>
              <div className="flex items-center space-x-2">
                <select
                  value={audioSettings?.overdueAlert}
                  onChange={(e) => handleSettingChange('overdueAlert', e?.target?.value)}
                  className="flex-1 px-2 py-1 text-xs bg-background border border-border rounded focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {soundOptions?.map(option => (
                    <option key={option?.value} value={option?.value}>
                      {option?.label}
                    </option>
                  ))}
                </select>
                <Button
                  variant="ghost"
                  size="xs"
                  iconName="Play"
                  onClick={() => playTestSound(audioSettings?.overdueAlert)}
                />
              </div>
            </div>
          </div>

          {/* Test All Sounds */}
          <div className="pt-3 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              iconName="Volume2"
              iconPosition="left"
              onClick={() => {
                playTestSound(audioSettings?.newOrderSound);
                setTimeout(() => playTestSound(audioSettings?.statusChangeSound), 500);
                setTimeout(() => playTestSound(audioSettings?.overdueAlert), 1000);
              }}
              className="w-full"
            >
              Test All Sounds
            </Button>
          </div>
        </div>
      )}
      {!audioSettings?.enabled && (
        <div className="text-center py-4">
          <Icon name="VolumeX" size={24} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-xs text-muted-foreground">Audio notifications disabled</p>
        </div>
      )}
    </div>
  );
};

export default AudioNotificationControls;