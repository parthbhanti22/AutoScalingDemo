import { useState, useEffect, useRef, useCallback } from 'react';
import type { Metrics, MetricPoint, Instance, LogMessage, LogLevel } from '../types';
import { InstanceState } from '../types';

const MAX_METRIC_POINTS = 30;
const MAX_LOG_POINTS = 100;
const INITIAL_INSTANCES = 2;

const generateInitialMetrics = (): Metrics => {
  const now = new Date();
  const data: { cpu: MetricPoint[], networkIn: MetricPoint[], requestCount: MetricPoint[] } = {
    cpu: [],
    networkIn: [],
    requestCount: []
  };

  for (let i = MAX_METRIC_POINTS - 1; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 2000);
    const timeStr = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const baseCpu = 5 + Math.random() * 5;
    const baseNetwork = 0.5 + Math.random() * 0.5;
    const baseRequests = 50 + Math.random() * 25;
    data.cpu.push({ time: timeStr, value: baseCpu });
    data.networkIn.push({ time: timeStr, value: baseNetwork });
    data.requestCount.push({ time: timeStr, value: baseRequests });
  }
  return data;
};

const generateInitialInstances = (): Instance[] => {
  return Array.from({ length: INITIAL_INSTANCES }, (_, i) => ({
    id: `i-${Math.random().toString(36).substring(2, 10)}`,
    state: InstanceState.Running,
    launchTime: Date.now(),
  }));
};

const initialLogs: LogMessage[] = [{
    id: 0,
    level: 'INFO',
    message: 'System initialized. Standing by.',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}];

export const useMockMetrics = (isAttacking: boolean) => {
  const [metrics, setMetrics] = useState<Metrics>(generateInitialMetrics);
  const [instances, setInstances] = useState<Instance[]>(generateInitialInstances);
  const [logs, setLogs] = useState<LogMessage[]>(initialLogs);
  const intervalRef = useRef<number | null>(null);
  const logIdCounter = useRef(1);

  const addLog = (level: LogLevel, message: string) => {
    setLogs(prev => {
        const newLog: LogMessage = {
            id: logIdCounter.current++,
            level,
            message,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        };
        return [...prev, newLog].slice(-MAX_LOG_POINTS);
    });
  };
  
  const clearMetrics = useCallback(() => {
    setMetrics(generateInitialMetrics());
    setInstances(generateInitialInstances());
    setLogs(initialLogs);
    logIdCounter.current = 1;
    addLog('INFO', 'Simulation reset to nominal state.');
  }, []);

  useEffect(() => {
    const updateMetricsAndInstances = () => {
      let newCpuVal: number;
      
      setMetrics(prevMetrics => {
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const lastCpu = prevMetrics.cpu[prevMetrics.cpu.length - 1]?.value || 10;
        const lastNetwork = prevMetrics.networkIn[prevMetrics.networkIn.length - 1]?.value || 1;
        const lastRequests = prevMetrics.requestCount[prevMetrics.requestCount.length - 1]?.value || 100;
        
        let newCpu, newNetwork, newRequests;

        if (isAttacking) {
          newCpu = Math.min(95, lastCpu + (Math.random() * 10 - 2));
          newNetwork = Math.min(50, lastNetwork + (Math.random() * 5 - 0.5));
          newRequests = Math.min(5000, lastRequests + (Math.random() * 500 - 50));
        } else {
          newCpu = Math.max(5, lastCpu + (Math.random() * 2 - 1.5));
          newNetwork = Math.max(0.5, lastNetwork + (Math.random() * 0.2 - 0.15));
          newRequests = Math.max(50, lastRequests + (Math.random() * 20 - 15));
        }
        
        newCpuVal = newCpu;
        return {
          cpu: [...prevMetrics.cpu.slice(1), { time: now, value: newCpu }],
          networkIn: [...prevMetrics.networkIn.slice(1), { time: now, value: newNetwork }],
          requestCount: [...prevMetrics.requestCount.slice(1), { time: now, value: newRequests }],
        };
      });

      // --- Instance & Log Updates ---
      setInstances(current => {
          const runningInstances = current.filter(i => i.state === InstanceState.Running);
          let updatedInstances = current.map(inst => {
              if (inst.state === InstanceState.Pending && Date.now() - inst.launchTime > 5000) {
                  addLog('AUTOSCALE', `Instance ${inst.id} is now Running.`);
                  return { ...inst, state: InstanceState.Running };
              }
              if (inst.state === InstanceState.Terminating && Date.now() - inst.launchTime > 3000) {
                  addLog('AUTOSCALE', `Instance ${inst.id} successfully terminated.`);
                  return null;
              }
              return inst;
          }).filter((i): i is Instance => i !== null);

          // Scale up
          if (newCpuVal > 70 && runningInstances.length < 16 && updatedInstances.filter(i => i.state === InstanceState.Pending).length === 0) {
              const newId = `i-${Math.random().toString(36).substring(2, 10)}`;
              addLog('AUTOSCALE', `High CPU detected! Launching new instance ${newId}...`);
              updatedInstances.push({ id: newId, state: InstanceState.Pending, launchTime: Date.now() });
          }

          // Scale down
          if (newCpuVal < 30 && runningInstances.length > INITIAL_INSTANCES) {
              const toTerminate = runningInstances[runningInstances.length - 1];
              if (toTerminate && !updatedInstances.find(i => i.id === toTerminate.id && i.state === InstanceState.Terminating)) {
                  addLog('AUTOSCALE', `CPU nominal. Terminating instance ${toTerminate.id} to save cost.`);
                  updatedInstances = updatedInstances.map(i => i.id === toTerminate.id ? { ...i, state: InstanceState.Terminating, launchTime: Date.now() } : i);
              }
          }
          return updatedInstances;
      });

      // Log CPU status
      if (newCpuVal > 85) {
          addLog('CRITICAL', `CPU at ${newCpuVal.toFixed(1)}%. System under extreme load!`);
      } else if (newCpuVal > 60) {
          addLog('WARN', `CPU at ${newCpuVal.toFixed(1)}%. High utilization detected.`);
      }
      
      // Add random request log
      if (Math.random() > 0.6) {
        const ip = `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`;
        addLog('INFO', `Request received from ${ip}`);
      }
    };
    
    intervalRef.current = window.setInterval(updateMetricsAndInstances, 1500);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isAttacking]);

  return { metrics, instances, logs, clearMetrics };
};