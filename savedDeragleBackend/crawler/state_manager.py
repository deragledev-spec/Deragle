from config.events.event_bus import event_bus

states= {
  "metadata_worker_busy":False
}

def add_busy_state(worker):
  states[worker] = True
  
def remove_busy_state(worker):
  states[worker] = False

event_bus.on("add:busy",add_busy_state)
event_bus.on("remove:busy",remove_busy_state)

print("state_manager starting...")