const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getVersion: () => ipcRenderer.invoke('get-version'),

  closeWindow: () => {
    ipcRenderer.send('close-window');
  },

  minimizeWindow: () => {
    ipcRenderer.send('minimize-window');
  },

  maximizeWindow: () => {
    ipcRenderer.send('maximize-window');
  },

  onCopyDisplay: callback => {
    ipcRenderer.on('copy-display', callback);
  },

  onPasteToDisplay: callback => {
    ipcRenderer.on('paste-to-display', callback);
  },

  onClearCalculator: callback => {
    ipcRenderer.on('clear-calculator', callback);
  },

  openExternal: (url) => ipcRenderer.invoke('open-external', url),

  removeAllListeners: channel => {
    const allowedChannels = ['copy-display', 'paste-to-display', 'clear-calculator'];
    if (allowedChannels.includes(channel)) {
      ipcRenderer.removeAllListeners(channel);
    }
  },
});
