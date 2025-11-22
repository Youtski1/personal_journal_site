export const initDate = {
    isValid: {
        title: false,
        date: false,
        text: false
    },
    values: {
        title: '',
        date: '',
        description: '',
        text: ''
    },
    isFormReady: false
};


export function formReducer(state, action) {
    switch(action.type) {  

        case 'SET_VALUE': {
            const isValid = (action.payload.value);
            return {
                ...state, 
                isValid: {...state.isValid, [action.payload.name]: isValid}, 
                values: {...state.values, [action.payload.name]: action.payload.value}
            };
        }

        case 'SET_ITEM': {
            const item = action.payload;
            return {
                isValid: {
                    title: true,
                    date: true,
                    text: true
                },
                values: {
                    title: item.title,
                    date: item.date,
                    description: item.description,
                    text: item.text
                },
                isFormReady: false
            };
        }

        case 'CLEAR': {
            return {...initDate};
        }

        case 'SAVE': {
            return {
                ...state,
                isFormReady: true
            };
        }

    }
}