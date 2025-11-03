import {StyleSheet} from 'react-native'
export const style= StyleSheet.create({
    container:{
        flex:1,
        alignItems:'center',
        justifyContent:'center',
        width: '100%'
      
    },
    
    logoContainer: {
      justifyContent: 'center', 
      alignItems: 'center',     
      width: '100%',
      color: 'white',
},

    logo:{ 
        resizeMode: 'contain',
        minWidth: 120, 
        maxWidth: 200, 
        maxHeight: 200, 
        minHeight: 120, 
        borderRadius:100,
        marginBottom: 40,
    },
    
    
    
    input:{
        borderWidth: 1,
        borderRadius: 15, 
        color: 'white',
        borderColor: 'white',
        padding: 8,
        marginTop: 10,
        height:50,
        width: 460,
        alignItems:'center',
        justifyContent:'center',
        margin: 10,
        textAlign: 'center',
        fontSize: 20,   
        fontFamily: 'Montserrat-Regular'
    },

     
  icon: {
    left: 30,
    width:35,
    height:35,  
    margin: 20,           
    tintColor: '#ffffffff',

  },

icon2: {
    position: 'absolute', 
    left: 30,
    width:30,
    height:30,  
    margin: 20,           
    tintColor: '#ffffffff',
  },
esqueci:{
    color:'white', 
    flexDirection: 'row-reverse'
  }, 
 botoes: {
  backgroundColor: 'white',
  borderRadius: 10,
  width: 450, 
  height: 70,
  margin: 10,
  justifyContent: 'center', 
  alignItems: 'center',     
},
botaoTexto: {
  fontSize: 25,
  fontFamily: 'Montserrat-Regular',
  color: 'blue',
  textAlign: 'center',
},
textos: {
  fontFamily: 'Montserrat-Regular', 
  fontSize: 15,
  color: 'white',
  textAlign: 'left',
  justifyContent: 'left',

},
drawerContent: {
   flex:1, 
   maxWidth: 250,
   borderRadius: 20,
},
sideContainer: {
  position: 'absolute',
  top: 0,
  flexDirection: "column",
  alignItems: "flex-start",
}, 
itemContainer: {
 justifyContent: 'center', 
  alignItems: 'center',  
  flexDirection: 'row',    
  alignItems: 'center',     
  paddingHorizontal: 10,
  marginVertical: 5,
},

texts :{
  color: 'white',
  textDecorationColor: 'white',
},

})

