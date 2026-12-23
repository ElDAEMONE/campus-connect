import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import {
  createEvent as createEventRequest,
  getEventById,
  listEvents,
  registerAttendee as registerAttendeeRequest,
  resetDemoEvents,
  updateEvent as updateEventRequest,
} from '../../services/eventService';

const messageFromError = (error) => error?.message || 'Something went wrong. Please try again.';

export const fetchEvents = createAsyncThunk('events/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await listEvents();
  } catch (error) {
    return rejectWithValue(messageFromError(error));
  }
});

export const fetchEventById = createAsyncThunk('events/fetchById', async (id, { rejectWithValue }) => {
  try {
    return await getEventById(id);
  } catch (error) {
    return rejectWithValue(messageFromError(error));
  }
});

export const createEvent = createAsyncThunk('events/create', async (payload, { rejectWithValue }) => {
  try {
    return await createEventRequest(payload);
  } catch (error) {
    return rejectWithValue(messageFromError(error));
  }
});

export const updateEvent = createAsyncThunk('events/update', async (payload, { rejectWithValue }) => {
  try {
    return await updateEventRequest(payload);
  } catch (error) {
    return rejectWithValue(messageFromError(error));
  }
});

export const registerAttendee = createAsyncThunk(
  'events/registerAttendee',
  async (payload, { rejectWithValue }) => {
    try {
      return await registerAttendeeRequest(payload);
    } catch (error) {
      return rejectWithValue(messageFromError(error));
    }
  },
);

export const resetDemoData = createAsyncThunk('events/resetDemo', async (_, { rejectWithValue }) => {
  try {
    return await resetDemoEvents();
  } catch (error) {
    return rejectWithValue(messageFromError(error));
  }
});

const initialState = {
  items: [],
  status: 'idle',
  detailStatus: 'idle',
  mutationStatus: 'idle',
  registrationStatus: 'idle',
  error: null,
  detailError: null,
  mutationError: null,
  registrationError: null,
  selectedId: null,
  filters: {
    search: '',
    category: 'All',
    status: 'All',
  },
};

function upsert(items, event) {
  const index = items.findIndex((item) => item.id === event.id);
  if (index >= 0) items[index] = event;
  else items.push(event);
}

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    setSelectedEvent(state, action) {
      state.selectedId = action.payload;
    },
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearMutationState(state) {
      state.mutationStatus = 'idle';
      state.mutationError = null;
    },
    clearRegistrationState(state) {
      state.registrationStatus = 'idle';
      state.registrationError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEvents.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchEventById.pending, (state) => {
        state.detailStatus = 'loading';
        state.detailError = null;
      })
      .addCase(fetchEventById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.selectedId = action.payload.id;
        upsert(state.items, action.payload);
      })
      .addCase(fetchEventById.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.detailError = action.payload;
      })
      .addCase(createEvent.pending, (state) => {
        state.mutationStatus = 'loading';
        state.mutationError = null;
      })
      .addCase(createEvent.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded';
        state.selectedId = action.payload.id;
        upsert(state.items, action.payload);
      })
      .addCase(createEvent.rejected, (state, action) => {
        state.mutationStatus = 'failed';
        state.mutationError = action.payload;
      })
      .addCase(updateEvent.pending, (state) => {
        state.mutationStatus = 'loading';
        state.mutationError = null;
      })
      .addCase(updateEvent.fulfilled, (state, action) => {
        state.mutationStatus = 'succeeded';
        upsert(state.items, action.payload);
      })
      .addCase(updateEvent.rejected, (state, action) => {
        state.mutationStatus = 'failed';
        state.mutationError = action.payload;
      })
      .addCase(registerAttendee.pending, (state) => {
        state.registrationStatus = 'loading';
        state.registrationError = null;
      })
      .addCase(registerAttendee.fulfilled, (state, action) => {
        state.registrationStatus = 'succeeded';
        upsert(state.items, action.payload.event);
      })
      .addCase(registerAttendee.rejected, (state, action) => {
        state.registrationStatus = 'failed';
        state.registrationError = action.payload;
      })
      .addCase(resetDemoData.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = 'succeeded';
        state.selectedId = null;
      });
  },
});

export const { setSelectedEvent, setFilters, clearMutationState, clearRegistrationState } =
  eventsSlice.actions;

export const selectEvents = (state) => state.events.items;
export const selectEventsStatus = (state) => state.events.status;
export const selectEventsError = (state) => state.events.error;
export const selectEventDetailStatus = (state) => state.events.detailStatus;
export const selectEventDetailError = (state) => state.events.detailError;
export const selectMutationStatus = (state) => state.events.mutationStatus;
export const selectMutationError = (state) => state.events.mutationError;
export const selectRegistrationStatus = (state) => state.events.registrationStatus;
export const selectRegistrationError = (state) => state.events.registrationError;
export const selectFilters = (state) => state.events.filters;
export const selectSelectedId = (state) => state.events.selectedId;

export const selectEventById = (state, id) =>
  state.events.items.find((event) => event.id === id) || null;

export const selectSelectedEvent = createSelector(
  [selectEvents, selectSelectedId],
  (events, selectedId) => events.find((event) => event.id === selectedId) || null,
);

export const selectFilteredEvents = createSelector(
  [selectEvents, selectFilters],
  (events, filters) => {
    const search = filters.search.trim().toLowerCase();
    return events.filter((event) => {
      const matchesSearch =
        !search ||
        event.title.toLowerCase().includes(search) ||
        event.venue.toLowerCase().includes(search) ||
        event.organizer.toLowerCase().includes(search);
      const matchesCategory = filters.category === 'All' || event.category === filters.category;
      const matchesStatus = filters.status === 'All' || event.status === filters.status;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  },
);

export default eventsSlice.reducer;
