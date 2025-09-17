const { createApp, ref, computed } = Vue

  createApp({
    setup() {
       const vhora = ref(0)
       const nhoras = ref(0)

       const salud = ref(0)
       const pension = ref(0)
       const icbf = ref(0)

       const bonificacion = ref(0)
       const primas = ref(0)
       const prestamo = ref(0)
        


        const salarioBasico = computed(() => {
        return vhora.value * nhoras.value
        })

        const dedu_salud = computed(() => {
        return salarioBasico.value * (salud.value/100)
        })
       
        
       const dedu_icbf = computed(() => {
       return salarioBasico.value * ( icbf.value/100)  
       })
        

       const dedu_pension = computed(() => {
       return salarioBasico.value * (pension.value/100)
       })

       const total_deduccion = computed(() => {
       return dedu_icbf.value + dedu_pension.value + dedu_salud.value 
       })

       const sum_bonificacion = computed(() => {
       return salarioBasico.value * (bonificacion.value/100)
       })

       const total_aportes = computed(() => {
       return prestamo.value + primas.value + sum_bonificacion.value
       })

       const total_pago = computed(() => {
       return salarioBasico.value - total_deduccion.value + total_aportes.value
       })
        

      return {
       vhora,
       nhoras,
       salarioBasico,
       salud,
       pension,
       icbf,
       dedu_salud,
       dedu_icbf,
       dedu_pension,
       total_deduccion,
       bonificacion,
       sum_bonificacion,
       primas,
       prestamo,
       total_aportes,
       total_pago
      }
    }
  }).mount('#app1')