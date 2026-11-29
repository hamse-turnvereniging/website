<script lang="ts" setup>
import { breakpointsTailwind } from "@vueuse/core";
import {
  familyMemberDiscount,
  is60PlusAtEndOfThisYearDiscount,
  secondSportDiscount,
} from "#shared/data/inschrijving";
import { formatFee, getGroupFee, getRegistrationMonth } from "#shared/utils/inschrijving-pricing";

useSeoMeta({
  title: "Sportaanbod, lesuren en lidgeld",
  description: "Bekijk de lesuren, sporthallen en lidgelden voor kleuterturnen, toestelturnen, trampoline, BBB, callanetics en net-voetbal in Tessenderlo-Ham.",
});

const now = useNow({ interval: 60_000 });
const registrationMonth = computed(() => getRegistrationMonth(now.value));

const feeCategories = [
  {
    label: "Jeugd",
    groups: [
      { label: "Turnen kleuters", group: "Turnen - 1ste kleuterklas" },
      { label: "Turnen 1ste, 2de en 3de leerjaar", group: "Turnen - 1ste, 2de en 3de leerjaar" },
      { label: "Turnen vanaf het 4de leerjaar", group: "Turnen - vanaf het 4de leerjaar" },
      { label: "Trampoline", group: "Trampoline" },
    ],
  },
  {
    label: "Volwassenen",
    groups: [
      { label: "BBB", group: "BBB" },
      { label: "Callanetics", group: "Callanetics" },
      { label: "Net-voetbal", group: "Net-voetbal" },
    ],
  },
];

function feeFor(group: string, month: number | null = registrationMonth.value) {
  return formatFee(getGroupFee(group, month));
}

const breakpoints = useBreakpoints(breakpointsTailwind);
</script>

<!-- eslint-disable vue/no-multiple-template-root -->
<template>
  <section id="banner">
    <div class="max-w-6xl mx-auto flex flex-col px-8 py-[120px]">
      <h1>Aanbod</h1>
    </div>
  </section>
  <div class="flex flex-col gap-16 pt-16">
    <section id="turnen" class="max-w-6xl mx-auto flex flex-col gap-8 px-8">
      <motion-reveal class="flex flex-col-reverse md:flex-row items-center gap-4 md:gap-8">
        <div class="flex flex-1 flex-col gap-4">
          <h2>Turnen</h2>
          <p>
            Toestelturnen is een veelzijdige en uitdagende turnsport waarbij kracht, lenigheid,
            evenwicht en coördinatie centraal staan. Onze gymnasten oefenen op verschillende
            toestellen zoals de brug, balk, trampoline, ringen,...
          </p>
          <p>
            Elk toestel vraagt om specifieke vaardigheden die op een <span class="font-semibold">speelse en veilige manier</span>
            worden aangeleerd en ontwikkeld.
          </p>
        </div>
        <div class="flex-1">
          <nuxt-img
            class="w-full rounded-lg"
            fit="cover"
            src="/images/aanbod/turnen/turnen.jpg"
            alt="Turnen afbeelding"
            width="600"
            height="400"
          />
        </div>
      </motion-reveal>
      <motion-reveal as="p" class="text-center text-xl">
        Onze turnclub biedt toestelturnen aan voor verschillende leeftijden en niveaus:
      </motion-reveal>
      <motion-reveal id="turnen-kleuters" class="flex flex-col md:flex-row items-center gap-4 md:gap-8">
        <div class="flex-1">
          <nuxt-img
            class="flex-none md:ml-auto rounded-lg"
            fit="cover"
            src="/images/aanbod/turnen/kleuters.jpg"
            alt="Turnen kleuters afbeelding"
            width="400"
            height="267"
          />
        </div>
        <div class="flex flex-1 flex-col gap-4">
          <h3>Kleuters</h3>
          <p>
            Op een speelse manier maken kleuters kennis met de basisvaardigheden van turnen. We
            werken aan motoriek, coördinatie en <span class="font-semibold">plezier in bewegen</span>, met aangepaste toestellen en
            oefeningen.
          </p>
          <div class="py-2 flex sm:block">
            <u-modal
              :fullscreen="breakpoints.smallerOrEqual('sm').value"
              :ui="{ content: 'md:max-w-max' }"
            >
              <u-button
                label="Meer info & lidgeld"
                class="flex-1"
                icon="i-lucide-info"
                color="secondary"
                size="xl"
              />
              <template #content="{ close }">
                <div class="flex flex-col gap-4 p-6 h-full min-h-0">
                  <div class="flex justify-between gap-4">
                    <h3>Turnen kleuters</h3>
                    <u-button
                      icon="i-lucide-x"
                      variant="ghost"
                      color="neutral"
                      size="xl"
                      @click="close"
                    />
                  </div>
                  <div class="flex flex-1 flex-col gap-4 overflow-auto">
                    <div class="flex flex-wrap gap-4">
                      <div class="flex flex-col">
                        <div class="text-sm">Lidgeld</div>
                        <div class="font-semibold py-1">&euro; {{ feeFor('Turnen - 1ste kleuterklas') }} per seizoen</div>
                      </div>
                    </div>
                    <div class="flex flex-col md:flex-row gap-4">
                      <div class="flex flex-col items-center">
                        <h4>Kristoffelheem</h4>
                        <div class="w-full overflow-x-auto">
                          <table class="w-full">
                            <thead>
                              <tr>
                                <th>Groep</th>
                                <th>Wanneer?</th>
                                <th>Eerste les</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td>1ste<br />kleuterklas</td>
                                <td>woensdag<br />14u30 - 15u30u</td>
                                <td>9 september</td>
                              </tr>
                              <tr>
                                <td>2de en 3de<br />kleuterklas</td>
                                <td>woensdag<br />13u30 - 14u30u</td>
                                <td>9 september</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <div class="flex flex-col items-center">
                        <h4>'t Vlietje</h4>
                        <div class="w-full overflow-x-auto">
                          <table class="w-full">
                            <thead>
                              <tr>
                                <th>Groep</th>
                                <th>Wanneer?</th>
                                <th>Eerste les</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td>1ste<br />kleuterklas</td>
                                <td>zaterdag<br />9u - 10u</td>
                                <td>5 september</td>
                              </tr>
                              <tr>
                                <td>2de en 3de<br />kleuterklas</td>
                                <td>zaterdag<br />10u - 11u</td>
                                <td>5 september</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                  <u-button
                    class="sm:hidden"
                    label="Sluiten"
                    variant="ghost"
                    size="xl"
                    color="secondary"
                    @click="close"
                  />
                </div>
              </template>
            </u-modal>
          </div>
        </div>
      </motion-reveal>
      <motion-reveal
        id="turnen-lagere-school"
        class="flex flex-col-reverse md:flex-row items-center gap-4 md:gap-8"
      >
        <div class="flex flex-1 flex-col gap-4">
          <h3>Lagere school</h3>
          <p>
            Hier leggen we de focus op het verder ontwikkelen van <span class="font-semibold">turnvaardigheden</span>. De kinderen
            leren technieken aan op de turntoestellen, steeds met aandacht voor een goede houding,
            controle en veiligheid.
          </p>
          <div class="py-2 flex sm:block">
            <u-modal
              :fullscreen="breakpoints.smallerOrEqual('sm').value"
              :ui="{ content: 'md:max-w-max' }"
            >
              <u-button
                label="Meer info & lidgeld"
                class="flex-1"
                icon="i-lucide-info"
                color="secondary"
                size="xl"
              />
              <template #content="{ close }">
                <div class="flex flex-col gap-4 p-6 h-full min-h-0">
                  <div class="flex justify-between gap-4">
                    <h3>Turnen lagere school</h3>
                    <u-button
                      icon="i-lucide-x"
                      variant="ghost"
                      color="neutral"
                      size="xl"
                      @click="close"
                    />
                  </div>
                  <div class="flex flex-1 flex-col gap-4 overflow-auto">
                    <div class="flex flex-wrap gap-4">
                      <div class="flex flex-col">
                        <div class="text-sm">Lidgeld 1ste, 2de en 3de leerjaar</div>
                        <div class="font-semibold py-1"><span>&euro; {{ feeFor('Turnen - 1ste, 2de en 3de leerjaar') }} per seizoen</span></div>
                      </div>
                      <div class="flex flex-col">
                        <div class="text-sm">Lidgeld vanaf het 4de leerjaar</div>
                        <div class="font-semibold py-1"><span>&euro; {{ feeFor('Turnen - vanaf het 4de leerjaar') }} per seizoen</span></div>
                      </div>
                    </div>
                    <div class="flex flex-col md:flex-row gap-4">
                      <div class="flex flex-col items-center">
                        <h4>Kristoffelheem</h4>
                        <div class="w-full overflow-x-auto">
                          <table class="w-full">
                            <thead>
                              <tr>
                                <th>Groep</th>
                                <th>Wanneer?</th>
                                <th>Eerste les</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td>1ste, 2de en 3de<br />leerjaar</td>
                                <td>woensdag<br />15u30 - 16u30u</td>
                                <td>9 september</td>
                              </tr>
                              <tr>
                                <td>vanaf het 4de<br />leerjaar</td>
                                <td>donderdag<br />18u - 19u30</td>
                                <td>3 september</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <div class="flex flex-col items-center">
                        <h4>'t Vlietje</h4>
                        <div class="w-full overflow-x-auto">
                          <table class="w-full">
                            <thead>
                              <tr>
                                <th>Groep</th>
                                <th>Wanneer?</th>
                                <th>Eerste les</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td>1ste, 2de en 3de<br />leerjaar</td>
                                <td>zaterdag<br />10u45 - 12u</td>
                                <td>5 september</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                  <u-button
                    class="sm:hidden"
                    label="Sluiten"
                    variant="ghost"
                    size="xl"
                    color="secondary"
                    @click="close"
                  />
                </div>
              </template>
            </u-modal>
          </div>
        </div>
        <div class="flex-1">
          <nuxt-img
            class="flex-none rounded-lg"
            fit="cover"
            src="/images/aanbod/turnen/lagere-school.jpg"
            alt="Turnen lagere school afbeelding"
            width="400"
            height="267"
          />
        </div>
      </motion-reveal>
      <!-- <div
        id="turnen-1ste-middelbaar"
        class="flex flex-col md:flex-row items-center gap-4 md:gap-8"
      >
        <div class="flex-1">
          <nuxt-img
            class="flex-none md:ml-auto rounded-lg"
            fit="cover"
            src="/images/aanbod/turnen/vanaf-1ste-middelbaar.jpg"
            alt="Turnen vanaf 1ste middelbaar afbeelding"
            width="400"
            height="267"
          />
        </div>
        <div class="flex flex-1 flex-col gap-4">
          <h3>Vanaf het 1ste middelbaar</h3>
          <p>
            Ook voor jongeren blijft toestelturnen uitdagend. We bouwen verder op eerder geleerde
            technieken en zetten in op persoonlijke groei, techniekverbetering en plezier in
            sporten.
          </p>
          <div class="py-2 flex sm:block">
            <u-modal
              :fullscreen="breakpoints.smallerOrEqual('sm').value"
              :ui="{ content: 'md:max-w-max' }"
            >
              <u-button
                label="Meer info & lidgeld"
                class="flex-1"
                icon="i-lucide-info"
                color="secondary"
                size="xl"
              />
              <template #content="{ close }">
                <div class="flex flex-col gap-4 p-6 h-full min-h-0">
                  <div class="flex justify-between gap-4">
                    <h3>Turnen vanaf het 1ste middelbaar</h3>
                    <u-button
                      icon="i-lucide-x"
                      variant="ghost"
                      color="neutral"
                      size="xl"
                      @click="close"
                    />
                  </div>
                  <div class="flex flex-1 flex-col gap-4 overflow-auto">
                    <div class="flex flex-wrap gap-4">
                      <div class="flex flex-col">
                        <div class="text-sm">Lidgeld</div>
                        <div class="font-semibold py-1">&euro; {{ feeFor('Turnen - vanaf het 4de leerjaar') }} per seizoen</div>
                      </div>
                    </div>
                    <div class="w-full overflow-x-auto">
                      <table class="w-full">
                        <thead>
                          <tr>
                            <th>Waar?</th>
                            <th>Wanneer?</th>
                            <th>Eerste les</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Kristoffelheem</td>
                            <td>woensdag<br />18u30 - 20u</td>
                            <td>3 september</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <u-button
                    class="sm:hidden"
                    label="Sluiten"
                    variant="ghost"
                    size="xl"
                    color="secondary"
                    @click="close"
                  />
                </div>
              </template>
            </u-modal>
          </div>
        </div>
      </div> -->
      <motion-reveal as="p" class="text-center text-xl">
        Toestelturnen is een sport voor iedereen: jongens en meisjes, <span class="font-semibold">beginners en gevorderden</span>.
        Onder begeleiding van onze lesgevers turnen we in een veilige en stimulerende omgeving.
      </motion-reveal>
    </section>
    <section id="trampoline" class="max-w-6xl mx-auto flex flex-col gap-8 px-8">
      <motion-reveal class="flex flex-col md:flex-row items-center gap-4 md:gap-8">
        <div class="flex-1">
          <nuxt-img
            class="w-full rounded-lg"
            fit="cover"
            src="/images/aanbod/trampoline.jpg"
            alt="Trampoline afbeelding"
            width="600"
            height="400"
          />
        </div>
        <div class="flex flex-1 flex-col gap-4">
          <h2>Trampoline</h2>
          <p>
            Op de trampolines leren gymnasten stapsgewijs controle en techniek, van eenvoudige
            sprongen tot indrukwekkende bewegingen in de lucht.
          </p>
          <p>
            Bij ons kunnen kinderen <span class="font-semibold">vanaf het 1ste leerjaar</span> starten met trampolinespringen. We
            bouwen rustig op, met aandacht voor een goede lichaamshouding, sprongcontrole en vooral
            veiligheid. Iedereen werkt op zijn of haar <span class="font-semibold">eigen tempo en niveau</span>, onder begeleiding van
            enthousiaste en ervaren trainers.
          </p>
          <p>
            Er is geen eindleeftijd, ook jongeren zijn welkom om hun springtalent verder te
            ontwikkelen of gewoon plezier te beleven aan deze unieke sport.
          </p>
          <div class="py-2 flex sm:block">
            <u-modal
              :fullscreen="breakpoints.smallerOrEqual('sm').value"
              :ui="{ content: 'md:max-w-max' }"
            >
              <u-button
                label="Meer info & lidgeld"
                class="flex-1"
                icon="i-lucide-info"
                color="secondary"
                size="xl"
              />
              <template #content="{ close }">
                <div class="flex flex-col gap-4 p-6 h-full min-h-0">
                  <div class="flex justify-between gap-4">
                    <div class="flex flex-col">
                      <h3>Trampoline</h3>
                      <div class="text-sm text-neutral-300">(vanaf het 1ste leerjaar)</div>
                    </div>
                    <u-button
                      icon="i-lucide-x"
                      variant="ghost"
                      color="neutral"
                      size="xl"
                      @click="close"
                    />
                  </div>
                  <div class="flex flex-1 flex-col gap-4 overflow-auto">
                    <div class="flex flex-wrap gap-4">
                      <div class="flex flex-col">
                        <div class="text-sm">Lidgeld</div>
                        <div class="font-semibold py-1">&euro; {{ feeFor('Trampoline') }} per seizoen</div>
                      </div>
                    </div>
                    <div class="w-full overflow-x-auto">
                      <table class="w-full">
                        <thead>
                          <tr>
                            <th>Waar?</th>
                            <th>Wanneer?</th>
                            <th>Eerste les</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Kristoffelheem</td>
                            <td>zaterdag<br />10u30 - 12u</td>
                            <td>5 september</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <u-button
                    class="sm:hidden"
                    label="Sluiten"
                    variant="ghost"
                    size="xl"
                    color="secondary"
                    @click="close"
                  />
                </div>
              </template>
            </u-modal>
          </div>
        </div>
      </motion-reveal>
      <motion-reveal as="p" class="text-center text-xl">
        Trampolinespringen is niet alleen leuk, het verbetert ook je kracht, coördinatie en
        zelfvertrouwen.<br />Ideaal voor wie houdt van beweging met een vleugje adrenaline!
      </motion-reveal>
    </section>
    <section id="bbb" class="max-w-6xl mx-auto flex flex-col gap-8 px-8">
      <motion-reveal class="flex flex-col-reverse md:flex-row items-center gap-4 md:gap-8">
        <div class="flex flex-1 flex-col gap-4">
          <h2>BBB</h2>
          <p>
            BBB staat voor <span class="font-semibold">Billen, Buik, en Borst</span> - een leuke en effectieve groepsles die focust op
            het versterken en verstevigen van deze drie zones. Tijdens de les werken we aan
            spierversterking, vetverbranding en een betere lichaamshouding, op motiverende muziek en
            in een energieke groepssfeer.
          </p>
          <p>
            De lessen zijn laagdrempelig en geschikt voor <span class="font-semibold">alle leeftijden en niveaus</span>. Of je nu net
            begint met sporten of je conditie en kracht verder wil opbouwen: bij BBB kan je op je
            eigen tempo meedoen.
          </p>
          <div class="py-2 flex sm:block">
            <u-modal
              :fullscreen="breakpoints.smallerOrEqual('sm').value"
              :ui="{ content: 'md:max-w-max' }"
            >
              <u-button
                label="Meer info & lidgeld"
                class="flex-1"
                icon="i-lucide-info"
                color="secondary"
                size="xl"
              />
              <template #content="{ close }">
                <div class="flex flex-col gap-4 p-6 h-full min-h-0">
                  <div class="flex justify-between gap-4">
                    <h3>BBB</h3>
                    <u-button
                      icon="i-lucide-x"
                      variant="ghost"
                      color="neutral"
                      size="xl"
                      @click="close"
                    />
                  </div>
                  <div class="flex flex-1 flex-col gap-4 overflow-auto">
                    <div class="flex flex-wrap gap-4">
                      <div class="flex flex-col">
                        <div class="text-sm">Lidgeld</div>
                        <div class="font-semibold py-1">&euro; {{ feeFor('BBB') }} per seizoen</div>
                      </div>
                    </div>
                    <div class="w-full overflow-x-auto">
                      <table class="w-full">
                        <thead>
                          <tr>
                            <th>Waar?</th>
                            <th>Wanneer?</th>
                            <th>Eerste les</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Kristoffelheem</td>
                            <td>woensdag<br />19u - 20u</td>
                            <td>9 september</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <u-button
                    class="sm:hidden"
                    label="Sluiten"
                    variant="ghost"
                    size="xl"
                    color="secondary"
                    @click="close"
                  />
                </div>
              </template>
            </u-modal>
          </div>
        </div>
        <div class="flex-1">
          <nuxt-img
            class="w-full rounded-lg"
            fit="cover"
            src="/images/aanbod/bbb.jpg"
            alt="BBB afbeelding"
            width="600"
            height="400"
          />
        </div>
      </motion-reveal>
      <motion-reveal as="p" class="text-center text-xl">
        Elke les is anders, maar steeds met hetzelfde doel:<br />sterker worden, je goed voelen en
        vooral plezier hebben in bewegen!
      </motion-reveal>
    </section>
    <section id="callanetics" class="max-w-6xl mx-auto flex flex-col gap-8 px-8">
      <motion-reveal class="flex flex-col md:flex-row items-center gap-4 md:gap-8">
        <div class="flex-1">
          <nuxt-img
            class="w-full rounded-lg"
            fit="cover"
            src="/images/aanbod/callanetics.jpg"
            alt="Callanetics afbeelding"
            width="600"
            height="400"
          />
        </div>
        <div class="flex flex-1 flex-col gap-4">
          <h2>Callanetics</h2>
          <p>
            Callanetics is een rustige maar intensieve vorm van spierversterking die focust op diepe
            spieren, vooral in de buik, billen, benen en rug. Door <span class="font-semibold">kleine, gecontroleerde bewegingen</span>
            werk je aan kracht, lenigheid en een betere lichaamshouding - zonder schokken of impact
            op je gewrichten.
          </p>
          <p>
            Deze trainingsmethode is ideaal voor wie op een veilige en doeltreffende manier aan zijn
            lichaam wil werken. De oefeningen lijken misschien eenvoudig, maar ze zijn bijzonder
            effectief - al na een paar lessen merk je verschil in <span class="font-semibold">spierspanning en soepelheid</span>.
          </p>
          <p>
            Callanetics is geschikt voor alle leeftijden, ook voor mensen met rug- of
            gewrichtsklachten, dankzij de zachte en doordachte aanpak. Ademhaling, controle en
            precisie staan centraal, steeds in een ontspannen sfeer.
          </p>
          <div class="py-2 flex sm:block">
            <u-modal
              :fullscreen="breakpoints.smallerOrEqual('sm').value"
              :ui="{ content: 'md:max-w-max' }"
            >
              <u-button
                label="Meer info & lidgeld"
                class="flex-1"
                icon="i-lucide-info"
                color="secondary"
                size="xl"
              />
              <template #content="{ close }">
                <div class="flex flex-col gap-4 p-6 h-full min-h-0">
                  <div class="flex justify-between gap-4">
                    <h3>Callanetics</h3>
                    <u-button
                      icon="i-lucide-x"
                      variant="ghost"
                      color="neutral"
                      size="xl"
                      @click="close"
                    />
                  </div>
                  <div class="flex flex-1 flex-col gap-4 overflow-auto">
                    <div class="flex flex-wrap gap-4">
                      <div class="flex flex-col">
                        <div class="text-sm">Lidgeld</div>
                        <div class="font-semibold py-1">&euro; {{ feeFor('Callanetics') }} per seizoen</div>
                      </div>
                    </div>
                    <div class="w-full overflow-x-auto">
                      <table class="w-full">
                        <thead>
                          <tr>
                            <th>Waar?</th>
                            <th>Wanneer?</th>
                            <th>Eerste les</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Kristoffelheem</td>
                            <td>dinsdag<br />19u - 20u</td>
                            <td>8 september</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <u-button
                    class="sm:hidden"
                    label="Sluiten"
                    variant="ghost"
                    size="xl"
                    color="secondary"
                    @click="close"
                  />
                </div>
              </template>
            </u-modal>
          </div>
        </div>
      </motion-reveal>
      <motion-reveal as="p" class="text-center text-xl">
        Wil je werken aan je lichaam op een rustige maar doelgerichte manier? Dan is Callanetics
        iets voor jou!
      </motion-reveal>
    </section>
    <section id="net-voetbal" class="max-w-6xl mx-auto flex flex-col gap-8 px-8">
      <motion-reveal class="flex flex-col-reverse md:flex-row items-center gap-4 md:gap-8">
        <div class="flex flex-1 flex-col gap-4">
          <h2>Net-voetbal</h2>
          <p>
            Net-voetbal is een dynamische en leuke sport die het beste van <span class="font-semibold">voetbal en volleybal</span>
            combineert. Twee teams staan tegenover elkaar met een net ertussen en proberen de bal
            met maximum drie contacten terug over het net te spelen - zonder handen, dus met de
            voeten, benen, hoofd of borst.
          </p>
          <p>
            Deze sport vraagt snelheid, techniek, precisie en een goede teamgeest. Het is een
            uitstekende manier om je <span class="font-semibold">balcontrole en reactievermogen</span> te verbeteren, terwijl je ook
            stevig aan je conditie werkt.
          </p>
          <div class="py-2 flex sm:block">
            <u-modal
              :fullscreen="breakpoints.smallerOrEqual('sm').value"
              :ui="{ content: 'md:max-w-max' }"
            >
              <u-button
                label="Meer info & lidgeld"
                class="flex-1"
                icon="i-lucide-info"
                color="secondary"
                size="xl"
              />
              <template #content="{ close }">
                <div class="flex flex-col gap-4 p-6 h-full min-h-0">
                  <div class="flex justify-between gap-4">
                    <h3>Net-voetbal</h3>
                    <u-button
                      icon="i-lucide-x"
                      variant="ghost"
                      color="neutral"
                      size="xl"
                      @click="close"
                    />
                  </div>
                  <div class="flex flex-1 flex-col gap-4 overflow-auto">
                    <div class="flex flex-wrap gap-4">
                      <div class="flex flex-col">
                        <div class="text-sm">Lidgeld</div>
                        <div class="font-semibold py-1">&euro; {{ feeFor('Net-voetbal') }} per seizoen</div>
                      </div>
                    </div>
                    <div class="w-full overflow-x-auto">
                      <table class="w-full">
                        <thead>
                          <tr>
                            <th>Waar?</th>
                            <th>Wanneer?</th>
                            <th>Eerste les</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Kristoffelheem</td>
                            <td>woensdag<br />19u - 20u</td>
                            <td>9 september</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <u-button
                    class="sm:hidden"
                    label="Sluiten"
                    variant="ghost"
                    size="xl"
                    color="secondary"
                    @click="close"
                  />
                </div>
              </template>
            </u-modal>
          </div>
        </div>
        <div class="flex-1">
          <nuxt-img
            class="w-full rounded-lg"
            fit="cover"
            src="/images/aanbod/net-voetbal.jpg"
            alt="Net-voetbal afbeelding"
            width="600"
            height="400"
          />
        </div>
      </motion-reveal>
      <motion-reveal as="p" class="text-center text-xl">
        Of je nu al ervaring hebt met voetbal of gewoon op zoek bent naar een nieuwe uitdaging:
        iedereen is welkom!
      </motion-reveal>
    </section>
    <section id="lidgelden" class="w-full bg-secondary py-16">
      <motion-reveal class="max-w-6xl mx-auto flex flex-col gap-8 px-8">
        <h2 class="text-left text-white">Lidgelden</h2>
        <p class="text-white">Deze bedragen gelden bij inschrijving deze maand. Van januari tot en met juni daalt het lidgeld elke maand.</p>
        <div class="w-full overflow-x-auto">
          <table class="w-full lidgelden-table">
            <tbody>
              <template v-for="category in feeCategories" :key="category.label">
                <tr class="group-header">
                  <td colspan="2">{{ category.label }}</td>
                </tr>
                <tr v-for="{ label, group } in category.groups" :key="group">
                  <td>{{ label }}</td>
                  <td>
                    <template v-if="feeFor(group) !== feeFor(group, null)">
                      <span class="sr-only">Volledig lidgeld:</span>
                      <s class="mr-1 whitespace-nowrap">&euro; {{ feeFor(group, null) }}</s>
                      <span class="whitespace-nowrap">&euro; {{ feeFor(group) }}</span> voor het resterende seizoen
                    </template>
                    <template v-else>&euro; {{ feeFor(group) }} per seizoen</template>
                  </td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
        <div class="flex flex-col gap-1 text-white">
          <p class="font-semibold">Kortingen (cumuleerbaar)</p>
          <ul class="list-disc list-inside">
            <li>60-plussers: &euro; {{ is60PlusAtEndOfThisYearDiscount }} korting</li>
            <li>2de sport binnen de club: &euro; {{ secondSportDiscount }} korting</li>
            <li>2de gezinslid: &euro; {{ familyMemberDiscount }} korting</li>
          </ul>
        </div>
      </motion-reveal>
    </section>
  </div>
</template>

<style scoped>
@reference "./../assets/css/main.css";

section#banner {
  @apply bg-primary-300;
  background-image: url("/images/banner.jpg");
}

section#lidgelden h2 {
  @apply text-white;
}

table {
  @apply mb-1;

  thead {
    @apply border-b-secondary border-b-2;

    tr {
      th {
        @apply text-secondary p-3;
      }
    }
  }

  tbody {
    @apply border-b-secondary border-b-2;

    tr {
      @apply odd:bg-primary-200 odd:border-b-primary odd:border-b-1 even:bg-neutral-50 even:border-b-neutral-100 even:border-b-1;

      td {
        @apply text-center text-nowrap p-2 sm:p-4;
      }
    }
  }
}

p.text-center.text-xl {
  @apply text-secondary-500;
}

table.lidgelden-table {
  @apply mb-0;

  tbody {
    @apply border-b-0;

    tr {
      @apply bg-transparent border-b-1 border-b-white/25 even:border-b-white/25;

      td {
        @apply text-left text-white p-2 sm:p-3;

        &:last-child {
          @apply whitespace-normal;
        }
      }

      &:last-child {
        @apply border-b-0;
      }

      &.group-header td {
        @apply text-white font-bold text-2xl pt-6 text-left;
      }

      &.group-header:first-child td {
        @apply pt-0;
      }
    }
  }
}
</style>
