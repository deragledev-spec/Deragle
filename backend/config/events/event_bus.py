import asyncio
import inspect

class EventBus:
  def __init__(self):
    self._listeners = {}
    
  def on(self,event_name,listener):
    # this function register works for listeners
    if event_name not in self._listeners:
      self._listeners[event_name] = []
    self._listeners[event_name].append(listener)
  def emit(self,event_name,*args,**kwargs):
    # this func assign works to workers
    listeners = self._listeners.get(event_name,[])
    if not listeners:
      return
    if len(listeners) > 1:
      for listener in listeners:
        if inspect.iscoroutinefunction(listener):
          asyncio.create_task(listener(*args,**kwargs))
        else:
          listener(*args,**kwargs)
    else:
      listener = listeners[0]
      if inspect.iscoroutinefunction(listener):
        asyncio.create_task(listener(*args,**kwargs))
      else:
        listener(*args,**kwargs)

event_bus = EventBus()