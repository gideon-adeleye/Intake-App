import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { calculateTargets } from '../utils/calculations';

const useStore = create((set, get) => ({
  onboardingComplete: false,
  isLoading: true,
  user: {},
  targets: {},
  todayLog: [],
  history: [],
  settings: { colorScheme: 'light', weightUnit: 'kg', heightUnit: 'cm' },

  loadAll: async () => {
    try {
      const keys = ['user', 'targets', 'todayLog', 'history', 'settings', 'onboardingComplete'];
      const pairs = await AsyncStorage.multiGet(keys);
      const data = {};
      pairs.forEach(([k, v]) => { if (v) data[k] = JSON.parse(v); });
      set({
        user:               data.user               || {},
        targets:            data.targets            || {},
        todayLog:           data.todayLog           || [],
        history:            data.history            || [],
        settings:           data.settings           || { colorScheme: 'light' },
        onboardingComplete: data.onboardingComplete || false,
        isLoading:          false,
      });
    } catch (e) {
      console.log('loadAll error', e);
      set({ isLoading: false });
    }
  },

  completeOnboarding: async (params) => {
    try {
      const user = {
        name:           params.name,
        sex:            params.sex,
        age:            params.age,
        weightKg:       params.weightKg,
        heightCm:       params.heightCm,
        activityLevel:  params.activityLevel,
        goal:           params.goal,
        goalAdjustment: params.goalAdjustment,
        region:         'ng',
      };
      const targets = params.targets || {};
      await AsyncStorage.multiSet([
        ['user',               JSON.stringify(user)],
        ['targets',            JSON.stringify(targets)],
        ['onboardingComplete', JSON.stringify(true)],
      ]);
      set({ user, targets, onboardingComplete: true });
    } catch (e) {
      console.log('completeOnboarding error', e);
    }
  },

  updateProfile: async (updates) => {
    try {
      const newUser    = { ...get().user, ...updates };
      const newTargets = calculateTargets(newUser);
      await AsyncStorage.multiSet([
        ['user',    JSON.stringify(newUser)],
        ['targets', JSON.stringify(newTargets)],
      ]);
      set({ user: newUser, targets: newTargets });
    } catch (e) {
      console.warn('updateProfile error', e);
    }
  },

  addFoodEntry: async (entry) => {
    const newLog = [...get().todayLog, { ...entry, id: Date.now().toString(), timestamp: new Date().toISOString() }];
    set({ todayLog: newLog });
    await AsyncStorage.setItem('todayLog', JSON.stringify(newLog));
  },

  deleteFoodEntry: async (id) => {
    const newLog = get().todayLog.filter(e => e.id !== id);
    set({ todayLog: newLog });
    await AsyncStorage.setItem('todayLog', JSON.stringify(newLog));
  },

  getTodayTotals: () => {
    const log = get().todayLog;
    return log.reduce((acc, e) => ({
      cal:     acc.cal     + (e.cal     || 0),
      protein: acc.protein + (e.protein || 0),
      carbs:   acc.carbs   + (e.carbs   || 0),
      fat:     acc.fat     + (e.fat     || 0),
      fiber:   acc.fiber   + (e.fiber   || 0),
    }), { cal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });
  },

  resetAll: async () => {
    await AsyncStorage.clear();
    set({ onboardingComplete: false, user: {}, targets: {}, todayLog: [], history: [] });
  },
}));

export default useStore;
